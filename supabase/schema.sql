-- =========================================
-- 1. TABEL
-- =========================================
create table public.templates (
  id text primary key,                       -- contoh: 'elegan'
  nama text not null,
  kategori text not null default 'pernikahan',
  aktif boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  template_id text not null references public.templates(id),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,60}$'),
  content jsonb not null default '{}'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.guests (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  nama text not null,
  no_wa text,
  created_at timestamptz not null default now()
);

create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 80),
  hadir boolean not null,
  jumlah int not null default 1 check (jumlah between 1 and 10),
  created_at timestamptz not null default now()
);

create table public.wishes (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 80),
  pesan text not null check (char_length(pesan) between 1 and 500),
  tampil boolean not null default true,
  created_at timestamptz not null default now()
);

create index on public.invitations (owner_id);
create index on public.guests (invitation_id);
create index on public.rsvps (invitation_id);
create index on public.wishes (invitation_id);

-- updated_at otomatis
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end; $$;

create trigger invitations_updated_at
before update on public.invitations
for each row execute function public.set_updated_at();

-- =========================================
-- 2. HAK AKSES DASAR
-- =========================================
grant select on public.templates, public.invitations, public.wishes to anon;
grant select, insert, update, delete
  on public.templates, public.invitations, public.guests, public.rsvps, public.wishes
  to authenticated;

-- =========================================
-- 3. ROW LEVEL SECURITY
-- =========================================
alter table public.templates   enable row level security;
alter table public.invitations enable row level security;
alter table public.guests      enable row level security;
alter table public.rsvps       enable row level security;
alter table public.wishes      enable row level security;

-- templates: semua orang boleh melihat template aktif
create policy "publik lihat template aktif" on public.templates
  for select using (aktif);

-- invitations: pemilik kelola miliknya, publik hanya lihat yang aktif
create policy "pemilik kelola undangan" on public.invitations
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy "publik lihat undangan aktif" on public.invitations
  for select to anon, authenticated
  using (status = 'published' and (expires_at is null or expires_at > now()));

-- guests: hanya pemilik undangan
create policy "pemilik kelola tamu" on public.guests
  for all to authenticated
  using (exists (select 1 from public.invitations i
                 where i.id = invitation_id and i.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.invitations i
                 where i.id = invitation_id and i.owner_id = (select auth.uid())));

-- rsvps: pemilik bisa lihat & hapus (tamu kirim lewat fungsi di bawah)
create policy "pemilik lihat rsvp" on public.rsvps
  for select to authenticated
  using (exists (select 1 from public.invitations i
                 where i.id = invitation_id and i.owner_id = (select auth.uid())));

create policy "pemilik hapus rsvp" on public.rsvps
  for delete to authenticated
  using (exists (select 1 from public.invitations i
                 where i.id = invitation_id and i.owner_id = (select auth.uid())));

-- wishes: publik lihat ucapan yang tampil, pemilik kelola semua
create policy "publik lihat ucapan" on public.wishes
  for select to anon, authenticated
  using (tampil and exists (select 1 from public.invitations i
         where i.id = invitation_id and i.status = 'published'
           and (i.expires_at is null or i.expires_at > now())));

create policy "pemilik kelola ucapan" on public.wishes
  for all to authenticated
  using (exists (select 1 from public.invitations i
                 where i.id = invitation_id and i.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.invitations i
                 where i.id = invitation_id and i.owner_id = (select auth.uid())));

-- =========================================
-- 4. FUNGSI UNTUK TAMU (tanpa login)
-- =========================================
create or replace function public.kirim_rsvp(
  p_slug text, p_nama text, p_hadir boolean, p_jumlah int
) returns void
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  select id into v_id from public.invitations
  where slug = p_slug and status = 'published'
    and (expires_at is null or expires_at > now());
  if v_id is null then
    raise exception 'Undangan tidak ditemukan';
  end if;
  insert into public.rsvps (invitation_id, nama, hadir, jumlah)
  values (v_id, trim(p_nama), p_hadir, p_jumlah);
end; $$;

create or replace function public.kirim_ucapan(
  p_slug text, p_nama text, p_pesan text
) returns void
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  select id into v_id from public.invitations
  where slug = p_slug and status = 'published'
    and (expires_at is null or expires_at > now());
  if v_id is null then
    raise exception 'Undangan tidak ditemukan';
  end if;
  insert into public.wishes (invitation_id, nama, pesan)
  values (v_id, trim(p_nama), trim(p_pesan));
end; $$;

grant execute on function public.kirim_rsvp(text, text, boolean, int) to anon, authenticated;
grant execute on function public.kirim_ucapan(text, text, text) to anon, authenticated;

-- =========================================
-- 5. DATA AWAL
-- =========================================
insert into public.templates (id, nama, kategori) values
  ('elegan', 'Elegan Klasik', 'pernikahan'),
  ('floral', 'Floral Lembut', 'pernikahan');

-- Bucket publik untuk foto undangan (maks 5 MB per file)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('undangan', 'undangan', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- Hanya admin (user yang login) yang boleh upload, ubah, dan hapus
create policy "admin upload foto" on storage.objects
  for insert to authenticated with check (bucket_id = 'undangan');

create policy "admin ubah foto" on storage.objects
  for update to authenticated using (bucket_id = 'undangan');

create policy "admin hapus foto" on storage.objects
  for delete to authenticated using (bucket_id = 'undangan');

update storage.buckets
set file_size_limit = 10485760,  -- 10 MB
    allowed_mime_types = array[
      'image/jpeg', 'image/png', 'image/webp',
      'audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/ogg'
    ]
where id = 'undangan';

create policy "admin lihat foto" on storage.objects
  for select to authenticated using (bucket_id = 'undangan');

insert into public.templates (id, nama, kategori)
values ('nias', 'Adat Nias', 'pernikahan')
on conflict (id) do nothing;

insert into public.invitations (owner_id, template_id, slug, status, content)
select owner_id, 'nias', 'demo-nias', 'published', content
from public.invitations
where slug = 'demo-rizky-ayu'
on conflict (slug) do nothing;

-- Kode unik per tamu + waktu check-in
alter table public.guests
  add column if not exists kode text not null
    default upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6)),
  add column if not exists checkin_at timestamptz;

create unique index if not exists guests_invitation_kode
  on public.guests (invitation_id, kode);

-- PIN untuk penerima tamu
alter table public.invitations
  add column if not exists pin_checkin text;

-- Ambil nama tamu dari kode (untuk kartu QR di undangan)
create or replace function public.tamu_dari_kode(p_slug text, p_kode text)
returns table (nama text, kode text)
language sql stable security definer set search_path = '' as $$
  select g.nama, g.kode
  from public.guests g
  join public.invitations i on i.id = g.invitation_id
  where i.slug = p_slug
    and g.kode = upper(trim(p_kode))
    and (
      (i.status = 'published' and (i.expires_at is null or i.expires_at > now()))
      or i.owner_id = (select auth.uid())
    )
  limit 1;
$$;

-- Proses check-in oleh penerima tamu (butuh PIN)
create or replace function public.checkin_tamu(p_slug text, p_pin text, p_kode text)
returns table (hasil text, nama_tamu text, waktu timestamptz)
language plpgsql security definer set search_path = '' as $$
declare
  v_inv uuid;
  v_id uuid;
  v_nama text;
  v_waktu timestamptz;
begin
  select id into v_inv from public.invitations
  where slug = p_slug and pin_checkin is not null and pin_checkin = p_pin;
  if v_inv is null then
    raise exception 'PIN salah';
  end if;

  select g.id, g.nama, g.checkin_at into v_id, v_nama, v_waktu
  from public.guests g
  where g.invitation_id = v_inv and g.kode = upper(trim(p_kode));

  if v_id is null then
    return query select 'tidak_ditemukan'::text, null::text, null::timestamptz;
  elsif v_waktu is not null then
    return query select 'sudah'::text, v_nama, v_waktu;
  else
    update public.guests set checkin_at = now() where id = v_id;
    return query select 'berhasil'::text, v_nama, now();
  end if;
end; $$;

-- Daftar tamu untuk halaman pemindai (butuh PIN)
create or replace function public.daftar_checkin(p_slug text, p_pin text)
returns table (kode text, nama_tamu text, waktu timestamptz)
language plpgsql stable security definer set search_path = '' as $$
declare
  v_inv uuid;
begin
  select id into v_inv from public.invitations
  where slug = p_slug and pin_checkin is not null and pin_checkin = p_pin;
  if v_inv is null then
    raise exception 'PIN salah';
  end if;

  return query
    select g.kode, g.nama, g.checkin_at
    from public.guests g
    where g.invitation_id = v_inv
    order by g.nama;
end; $$;

grant execute on function public.tamu_dari_kode(text, text) to anon, authenticated;
grant execute on function public.checkin_tamu(text, text, text) to anon, authenticated;
grant execute on function public.daftar_checkin(text, text) to anon, authenticated;

update storage.buckets
set file_size_limit = 10485760,  -- 10 MB
    allowed_mime_types = array[
      'image/jpeg', 'image/png', 'image/webp',
      'audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/ogg'
    ]
where id = 'undangan';

-- Pratinjau undangan (termasuk draft) dengan ID rahasia
create or replace function public.pratinjau_undangan(p_slug text, p_id uuid)
returns table (id uuid, template_id text, content jsonb)
language sql stable security definer set search_path = '' as $$
  select i.id, i.template_id, i.content
  from public.invitations i
  where i.slug = p_slug and i.id = p_id;
$$;

grant execute on function public.pratinjau_undangan(text, uuid) to anon, authenticated;

insert into public.invitations (owner_id, template_id, slug, status, content)
select owner_id, 'floral', 'demo-floral', 'published', content
from public.invitations
where slug = 'demo-rizky-ayu'
on conflict (slug) do nothing;

-- 1. Tandai undangan demo
alter table public.invitations
  add column if not exists demo boolean not null default false;

update public.invitations
set demo = true
where slug in ('demo-rizky-ayu', 'demo-floral', 'demo-story', 'demo-nias', 'demo-chindo');

-- 2. RSVP: undangan demo tidak disimpan
create or replace function public.kirim_rsvp(
  p_slug text, p_nama text, p_hadir boolean, p_jumlah int
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_demo boolean;
begin
  select id, demo into v_id, v_demo from public.invitations
  where slug = p_slug and status = 'published'
    and (expires_at is null or expires_at > now());
  if v_id is null then
    raise exception 'Undangan tidak ditemukan';
  end if;
  if v_demo then
    return;
  end if;
  insert into public.rsvps (invitation_id, nama, hadir, jumlah)
  values (v_id, trim(p_nama), p_hadir, p_jumlah);
end; $$;

-- 3. Ucapan: undangan demo tidak disimpan
create or replace function public.kirim_ucapan(
  p_slug text, p_nama text, p_pesan text
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_demo boolean;
begin
  select id, demo into v_id, v_demo from public.invitations
  where slug = p_slug and status = 'published'
    and (expires_at is null or expires_at > now());
  if v_id is null then
    raise exception 'Undangan tidak ditemukan';
  end if;
  if v_demo then
    return;
  end if;
  insert into public.wishes (invitation_id, nama, pesan)
  values (v_id, trim(p_nama), trim(p_pesan));
end; $$;

-- 4. Bersihkan data uji coba di undangan demo
delete from public.rsvps
where invitation_id in (select id from public.invitations where demo);

delete from public.wishes
where invitation_id in (select id from public.invitations where demo);

-- 5. Ucapan contoh untuk setiap undangan demo
insert into public.wishes (invitation_id, nama, pesan)
select i.id, w.nama, w.pesan
from public.invitations i
cross join (values
  ('Keluarga Bapak Hendra', 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang harmonis, penuh cinta, dan selalu diberkati.'),
  ('Sinta & Raka', 'Bahagia selalu untuk kalian berdua. Tidak sabar bertemu di hari bahagia nanti!'),
  ('Teman Kuliah', 'Akhirnya! Semoga langgeng sampai kakek nenek. Selamat ya!')
) as w(nama, pesan)
where i.demo;