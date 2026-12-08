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