"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { contentSchema, type InvitationContent } from "@/lib/invitation-schema";
import { kontenAwal } from "@/lib/default-content";
import { daftarTemplate } from "@/templates/daftar";
import FotoUploader from "@/components/admin/foto-uploader";
import MusikUploader from "@/components/admin/musik-uploader";
import BagianTambahan from "@/components/admin/bagian-tambahan";
import { DAFTAR_SHIO } from "@/lib/shio";

type Status = "draft" | "published" | "archived";
type Acara = InvitationContent["acara"][number];
type Rekening = InvitationContent["amplop"][number];
type Pihak = "mempelai_pria" | "mempelai_wanita";
type Pesan = { jenis: "ok" | "error"; teks: string[] } | null;

const inputCls = "w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm";

function Kolom({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-stone-600">{label}</span>
      {children}
    </label>
  );
}

function Kartu({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <h2 className="mb-4 font-semibold">{judul}</h2>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

function bersihkan(c: InvitationContent): InvitationContent {
  const ls = c.live_streaming;
  const ak = c.alamat_kado;
  const dc = c.dress_code;

  return {
    ...c,
    kutipan: c.kutipan?.trim() || undefined,
    acara: c.acara.map((a) => ({ ...a, maps_url: a.maps_url?.trim() || undefined })),
    kisah: c.kisah
      .filter((k) => k.judul.trim() || k.cerita.trim())
      .map((k) => ({ ...k, tanggal: k.tanggal?.trim() || undefined })),
    live_streaming: ls?.url.trim()
      ? { ...ls, url: ls.url.trim(), keterangan: ls.keterangan?.trim() || undefined }
      : undefined,
    alamat_kado: ak?.alamat.trim() ? { ...ak, no_hp: ak.no_hp?.trim() || undefined } : undefined,
    dress_code: dc && (dc.keterangan.trim() || dc.warna.length > 0) ? dc : undefined,
    turut_mengundang: c.turut_mengundang.map((s) => s.trim()).filter(Boolean),
  };
}

function cekLengkap(c: InvitationContent): string[] {
  const kurang: string[] = [];
  if (!c.mempelai_pria.panggilan.trim()) kurang.push("Nama panggilan mempelai pria belum diisi.");
  if (!c.mempelai_wanita.panggilan.trim()) kurang.push("Nama panggilan mempelai wanita belum diisi.");
  c.acara.forEach((a, i) => {
    if (!a.nama.trim()) kurang.push(`Nama acara ke-${i + 1} belum diisi.`);
    if (!a.tanggal) kurang.push(`Tanggal acara ke-${i + 1} belum diisi.`);
  });
  return kurang;
}

export default function EditForm({ id }: { id: string }) {
  const [memuat, setMemuat] = useState(true);
  const [ditemukan, setDitemukan] = useState(true);
  const [slug, setSlug] = useState("");
  const [templateId, setTemplateId] = useState("elegan");
  const [status, setStatus] = useState<Status>("draft");
  const [berlaku, setBerlaku] = useState("");
  const [c, setC] = useState<InvitationContent>(kontenAwal());
  const [pesan, setPesan] = useState<Pesan>(null);
  const [menyimpan, setMenyimpan] = useState(false);

  useEffect(() => {
    createClient()
      .from("invitations")
      .select("slug, template_id, status, expires_at, content")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) {
          setDitemukan(false);
        } else {
          setSlug(data.slug);
          setTemplateId(data.template_id);
          setStatus(data.status);
          setBerlaku(data.expires_at ? String(data.expires_at).slice(0, 10) : "");
          const parsed = contentSchema.safeParse(data.content);
          setC(parsed.success ? parsed.data : { ...kontenAwal(), ...(data.content as object) });
        }
        setMemuat(false);
      });
  }, [id]);

  // ---------- pengubah isi form ----------
  const ubahMempelai = (pihak: Pihak, kunci: "nama" | "panggilan" | "orang_tua" | "nama_tionghoa" | "shio", nilai: string) =>
    setC((p) => ({ ...p, [pihak]: { ...p[pihak], [kunci]: nilai } }));

  const ubahAcara = (i: number, kunci: keyof Acara, nilai: string) =>
    setC((p) => ({ ...p, acara: p.acara.map((a, j) => (j === i ? { ...a, [kunci]: nilai } : a)) }));

  const tambahAcara = () =>
    setC((p) => ({ ...p, acara: [...p.acara, { nama: "", tanggal: "", lokasi: "", alamat: "", maps_url: "" }] }));

  const hapusAcara = (i: number) => setC((p) => ({ ...p, acara: p.acara.filter((_, j) => j !== i) }));

  const ubahRekening = (i: number, kunci: keyof Rekening, nilai: string) =>
    setC((p) => ({ ...p, amplop: p.amplop.map((r, j) => (j === i ? { ...r, [kunci]: nilai } : r)) }));

  const tambahRekening = () =>
    setC((p) => ({ ...p, amplop: [...p.amplop, { bank: "", nomor: "", atas_nama: "" }] }));

  const hapusRekening = (i: number) => setC((p) => ({ ...p, amplop: p.amplop.filter((_, j) => j !== i) }));

  // ---------- aksi ----------
  async function simpan() {
    setPesan(null);
    const bersih = bersihkan(c);

    if (status === "published") {
      const kurang = cekLengkap(bersih);
      if (kurang.length > 0) {
        setPesan({ jenis: "error", teks: kurang });
        return;
      }
    }

    const valid = contentSchema.safeParse(bersih);
    if (!valid.success) {
      setPesan({
        jenis: "error",
        teks: valid.error.issues.map((i) => `${i.path.join(" > ")}: ${i.message}`),
      });
      return;
    }

    setMenyimpan(true);
    const { error } = await createClient()
      .from("invitations")
      .update({
        slug,
        template_id: templateId,
        status,
        content: valid.data,
        expires_at: berlaku ? `${berlaku}T23:59:59+07:00` : null,
      })
      .eq("id", id);
    setMenyimpan(false);

    if (error) {
      setPesan({
        jenis: "error",
        teks: [error.code === "23505" ? "Link ini sudah dipakai undangan lain." : error.message],
      });
    } else {
      setPesan({ jenis: "ok", teks: ["Tersimpan."] });
    }
  }

  async function salinLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/u/${slug}`);
      setPesan({ jenis: "ok", teks: ["Link undangan disalin."] });
    } catch {
      setPesan({ jenis: "error", teks: ["Gagal menyalin link."] });
    }
  }

  // ---------- tampilan ----------
  if (memuat) return <p className="text-sm text-stone-500">Memuat...</p>;
  if (!ditemukan) {
    return (
      <p className="text-sm text-stone-500">
        Undangan tidak ditemukan. <Link href="/admin" className="underline">Kembali</Link>
      </p>
    );
  }

  const bagianMempelai: { pihak: Pihak; judul: string }[] = [
    { pihak: "mempelai_pria", judul: "Mempelai pria" },
    { pihak: "mempelai_wanita", judul: "Mempelai wanita" },
  ];

  return (
    <div className="grid gap-6 pb-28">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin" className="text-sm text-stone-500 hover:text-stone-900">
            ← Semua undangan
          </Link>
          <h1 className="text-2xl font-semibold">Edit undangan</h1>
        </div>
        <div className="flex gap-2">
          <Link
           href={`/admin/${id}/tamu`}
           className="rounded-full bg-stone-900 px-4 py-2 text-sm text-stone-50"
          >
           Tamu &amp; RSVP
          </Link>
          <button onClick={salinLink} className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm">
            Salin link
          </button>
          <Link
            href={`/u/${slug}?to=Tamu Undangan&pratinjau=${id}`}
            target="_blank"
            className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm"
          >
            Pratinjau
          </Link>
        </div>
      </div>

      <Kartu judul="Pengaturan">
        <div className="grid gap-4 sm:grid-cols-2">
          <Kolom label="Template">
            <select value={templateId} onChange={(e) => setTemplateId(e.target.value)} className={inputCls}>
              {daftarTemplate.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nama}
                </option>
              ))}
            </select>
          </Kolom>
          <Kolom label="Link (/u/...)">
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
              className={inputCls}
            />
          </Kolom>
          <Kolom label="Status">
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)} className={inputCls}>
              <option value="draft">Draft (belum bisa dibuka tamu)</option>
              <option value="published">Terbit (bisa dibuka tamu)</option>
              <option value="archived">Arsip (dinonaktifkan)</option>
            </select>
          </Kolom>
          <Kolom label="Berlaku sampai (opsional)">
            <input type="date" value={berlaku} onChange={(e) => setBerlaku(e.target.value)} className={inputCls} />
          </Kolom>
        </div>
      </Kartu>

      {bagianMempelai.map(({ pihak, judul }) => (
        <Kartu key={pihak} judul={judul}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Kolom label="Nama lengkap + gelar">
              <input
                value={c[pihak].nama}
                onChange={(e) => ubahMempelai(pihak, "nama", e.target.value)}
                className={inputCls}
              />
            </Kolom>
            <Kolom label="Nama panggilan">
              <input
                value={c[pihak].panggilan}
                onChange={(e) => ubahMempelai(pihak, "panggilan", e.target.value)}
                className={inputCls}
              />
            </Kolom>
          </div>
          <Kolom label="Keterangan orang tua">
            <input
              value={c[pihak].orang_tua}
              onChange={(e) => ubahMempelai(pihak, "orang_tua", e.target.value)}
              placeholder={pihak === "mempelai_pria" ? "Putra dari Bapak ... & Ibu ..." : "Putri dari Bapak ... & Ibu ..."}
              className={inputCls}
            />
          </Kolom>
          <Kolom label="Nama Tionghoa (opsional, untuk template Chindo)">
            <input
              value={c[pihak].nama_tionghoa ?? ""}
              onChange={(e) => ubahMempelai(pihak, "nama_tionghoa", e.target.value)}
              placeholder="陈伟明"
              className={inputCls}
            />
          </Kolom>
          <Kolom label="Shio (opsional, untuk template Chindo)">
            <select
              value={c[pihak].shio ?? ""}
              onChange={(e) => ubahMempelai(pihak, "shio", e.target.value)}
              className={inputCls}
            >
              <option value="">Tidak ditampilkan</option>
              {DAFTAR_SHIO.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.hanzi} {s.nama}
                </option>
              ))}
            </select>
          </Kolom>
        </Kartu>
      ))}

      <Kartu judul="Fitur tambahan">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={c.qr_checkin}
            onChange={(e) => setC((p) => ({ ...p, qr_checkin: e.target.checked }))}
            className="mt-1 h-4 w-4"
          />
          <span>
            <span className="block font-medium">QR check-in</span>
            <span className="block text-stone-500">
              Tamu mendapat kartu masuk ber-QR di undangannya, dan penerima tamu bisa memindainya di lokasi.
              Atur PIN di halaman Tamu &amp; RSVP.
            </span>
          </span>
        </label>
      </Kartu>
        <Kartu judul="Foto sampul (opsional)">
        <FotoUploader
          invitationId={id}
          maks={1}
          nilai={c.foto_sampul ? [c.foto_sampul] : []}
          onChange={(urls) => setC((p) => ({ ...p, foto_sampul: urls[0] }))}
        />
      </Kartu>

      <Kartu judul="Galeri (opsional)">
        <FotoUploader
          invitationId={id}
          maks={12}
          nilai={c.galeri}
          onChange={(urls) => setC((p) => ({ ...p, galeri: urls }))}
        />
      </Kartu>
      <Kartu judul="Musik latar (opsional)">
        <MusikUploader
          invitationId={id}
          nilai={c.musik}
          onChange={(url) => setC((p) => ({ ...p, musik: url }))}
        />
      </Kartu>
      <Kartu judul="Kutipan pembuka (opsional)">
        <textarea
          value={c.kutipan ?? ""}
          onChange={(e) => setC((p) => ({ ...p, kutipan: e.target.value }))}
          rows={3}
          className={inputCls}
        />
      </Kartu>

      <Kartu judul="Acara">
        {c.acara.map((a, i) => (
          <div key={i} className="grid gap-4 rounded-xl border border-stone-200 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Acara {i + 1}</p>
              {c.acara.length > 1 && (
                <button onClick={() => hapusAcara(i)} className="text-sm text-red-600">
                  Hapus
                </button>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Kolom label="Nama acara">
                <input value={a.nama} onChange={(e) => ubahAcara(i, "nama", e.target.value)} className={inputCls} />
              </Kolom>
              <Kolom label="Tanggal & jam (WIB)">
                <input
                  type="datetime-local"
                  value={a.tanggal.slice(0, 16)}
                  onChange={(e) => ubahAcara(i, "tanggal", e.target.value ? `${e.target.value}:00+07:00` : "")}
                  className={inputCls}
                />
              </Kolom>
              <Kolom label="Nama tempat">
                <input value={a.lokasi} onChange={(e) => ubahAcara(i, "lokasi", e.target.value)} className={inputCls} />
              </Kolom>
              <Kolom label="Alamat">
                <input value={a.alamat} onChange={(e) => ubahAcara(i, "alamat", e.target.value)} className={inputCls} />
              </Kolom>
            </div>
            <Kolom label="Link Google Maps (opsional)">
              <input
                value={a.maps_url ?? ""}
                onChange={(e) => ubahAcara(i, "maps_url", e.target.value)}
                placeholder="https://maps.app.goo.gl/..."
                className={inputCls}
              />
            </Kolom>
          </div>
        ))}
        <button onClick={tambahAcara} className="rounded-xl border border-dashed border-stone-300 py-2 text-sm">
          + Tambah acara
        </button>
      </Kartu>
      <BagianTambahan id={id} c={c} setC={setC} />
      <Kartu judul="Amplop digital (opsional)">
        {c.amplop.map((r, i) => (
          <div key={i} className="grid gap-4 rounded-xl border border-stone-200 p-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
            <Kolom label="Bank / e-wallet">
              <input value={r.bank} onChange={(e) => ubahRekening(i, "bank", e.target.value)} className={inputCls} />
            </Kolom>
            <Kolom label="Nomor">
              <input value={r.nomor} onChange={(e) => ubahRekening(i, "nomor", e.target.value)} className={inputCls} />
            </Kolom>
            <Kolom label="Atas nama">
              <input
                value={r.atas_nama}
                onChange={(e) => ubahRekening(i, "atas_nama", e.target.value)}
                className={inputCls}
              />
            </Kolom>
            <button onClick={() => hapusRekening(i)} className="py-2 text-sm text-red-600">
              Hapus
            </button>
          </div>
        ))}
        <button onClick={tambahRekening} className="rounded-xl border border-dashed border-stone-300 py-2 text-sm">
          + Tambah rekening
        </button>
      </Kartu>

      {/* Bar simpan */}
      <div className="fixed inset-x-0 bottom-0 border-t border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
          <div className="text-sm">
            {pesan?.teks.map((t) => (
              <p key={t} className={pesan.jenis === "ok" ? "text-green-700" : "text-red-600"}>
                {t}
              </p>
            ))}
          </div>
          <button
            onClick={simpan}
            disabled={menyimpan}
            className="shrink-0 rounded-full bg-stone-900 px-6 py-2.5 text-stone-50 hover:bg-stone-700 disabled:opacity-60"
          >
            {menyimpan ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}