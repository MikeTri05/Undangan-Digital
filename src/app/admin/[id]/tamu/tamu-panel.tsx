"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Tamu = { id: string; nama: string; no_wa: string | null; kode: string; checkin_at: string | null };
type Rsvp = { id: string; nama: string; hadir: boolean; jumlah: number; created_at: string };
type Ucapan = { id: string; nama: string; pesan: string; tampil: boolean };
type Konten = {
  mempelai_pria?: { panggilan?: string };
  mempelai_wanita?: { panggilan?: string };
  qr_checkin?: boolean;
};

function nomorWa(no: string) {
  const angka = no.replace(/\D/g, "");
  return angka.startsWith("0") ? "62" + angka.slice(1) : angka;
}

function linkTamu(slug: string, t: Tamu, pakaiKode: boolean) {
  const q: Record<string, string> = pakaiKode ? { to: t.nama, k: t.kode } : { to: t.nama };
  return `${window.location.origin}/u/${slug}?${new URLSearchParams(q)}`;
}

function jam(iso: string) {
  return new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
}

function Kartu({ judul, aksi, children }: { judul: string; aksi?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">{judul}</h2>
        {aksi}
      </div>
      {children}
    </section>
  );
}

export default function TamuPanel({ id }: { id: string }) {
  const [memuat, setMemuat] = useState(true);
  const [slug, setSlug] = useState("");
  const [judul, setJudul] = useState("");
  const [qrAktif, setQrAktif] = useState(false);
  const [pin, setPin] = useState("");
  const [tamu, setTamu] = useState<Tamu[]>([]);
  const [rsvp, setRsvp] = useState<Rsvp[]>([]);
  const [ucapan, setUcapan] = useState<Ucapan[]>([]);
  const [input, setInput] = useState("");
  const [info, setInfo] = useState("");

  const muat = useCallback(async () => {
    const sb = createClient();
    const [inv, t, r, u] = await Promise.all([
      sb.from("invitations").select("slug, content, pin_checkin").eq("id", id).maybeSingle(),
      sb.from("guests").select("id, nama, no_wa, kode, checkin_at").eq("invitation_id", id).order("created_at"),
      sb
        .from("rsvps")
        .select("id, nama, hadir, jumlah, created_at")
        .eq("invitation_id", id)
        .order("created_at", { ascending: false }),
      sb
        .from("wishes")
        .select("id, nama, pesan, tampil")
        .eq("invitation_id", id)
        .order("created_at", { ascending: false }),
    ]);

    if (inv.data) {
      const c = inv.data.content as Konten;
      setSlug(inv.data.slug);
      setPin(inv.data.pin_checkin ?? "");
      setQrAktif(!!c.qr_checkin);
      setJudul(`${c.mempelai_pria?.panggilan ?? "?"} & ${c.mempelai_wanita?.panggilan ?? "?"}`);
    }
    setTamu((t.data as Tamu[]) ?? []);
    setRsvp((r.data as Rsvp[]) ?? []);
    setUcapan((u.data as Ucapan[]) ?? []);
    setMemuat(false);
  }, [id]);

  useEffect(() => {
    void muat();
  }, [muat]);

  // ---------- tamu ----------
  async function tambahTamu() {
    const baris = input
      .split("\n")
      .map((b) => b.trim())
      .filter(Boolean);
    if (baris.length === 0) return;

    const data = baris.map((b) => {
      const [nama, wa] = b.split(",").map((s) => s.trim());
      return { invitation_id: id, nama: nama.slice(0, 80), no_wa: wa ? nomorWa(wa) : null };
    });

    const { error } = await createClient().from("guests").insert(data);
    if (error) {
      setInfo(`Gagal menambah tamu: ${error.message}`);
      return;
    }
    setInput("");
    setInfo(`${data.length} tamu ditambahkan.`);
    void muat();
  }

  async function hapusTamu(t: Tamu) {
    if (!confirm(`Hapus ${t.nama} dari daftar tamu?`)) return;
    await createClient().from("guests").delete().eq("id", t.id);
    setTamu((x) => x.filter((y) => y.id !== t.id));
  }

  async function salinLink(t: Tamu) {
    await navigator.clipboard.writeText(linkTamu(slug, t, qrAktif));
    setInfo(`Link untuk ${t.nama} disalin.`);
  }

  async function salinSemua() {
    const teks = tamu.map((t) => `${t.nama}\n${linkTamu(slug, t, qrAktif)}`).join("\n\n");
    await navigator.clipboard.writeText(teks);
    setInfo(`${tamu.length} link tamu disalin. Tinggal tempel ke chat klien.`);
  }

  function kirimWa(t: Tamu) {
    const pesan =
      `Kepada Yth.\n${t.nama}\n\n` +
      `Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami, ${judul}.\n\n` +
      `Info lengkap acara${qrAktif ? ", konfirmasi kehadiran, dan QR masuk" : " dan konfirmasi kehadiran"}:\n` +
      `${linkTamu(slug, t, qrAktif)}\n\n` +
      `Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir. Terima kasih.`;
    const tujuan = t.no_wa ? `https://wa.me/${t.no_wa}` : "https://wa.me/";
    window.open(`${tujuan}?text=${encodeURIComponent(pesan)}`, "_blank");
  }

  // ---------- check-in ----------
  async function simpanPin() {
    if (!/^\d{4,8}$/.test(pin)) {
      setInfo("PIN harus 4–8 digit angka.");
      return;
    }
    const { error } = await createClient().from("invitations").update({ pin_checkin: pin }).eq("id", id);
    setInfo(error ? `Gagal menyimpan PIN: ${error.message}` : "PIN check-in disimpan.");
  }

  async function salinLinkPemindai() {
    await navigator.clipboard.writeText(`${window.location.origin}/checkin/${slug}`);
    setInfo("Link halaman pemindai disalin. Kirim ke penerima tamu bersama PIN-nya.");
  }

  // ---------- rsvp ----------
  function unduhCsv() {
    const baris = [
      ["Nama", "Kehadiran", "Jumlah", "Waktu"],
      ...rsvp.map((r) => [
        r.nama,
        r.hadir ? "Hadir" : "Tidak hadir",
        String(r.jumlah),
        new Date(r.created_at).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" }),
      ]),
    ];
    const csv = baris.map((b) => b.map((s) => `"${s.replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `rsvp-${slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ---------- ucapan ----------
  async function toggleUcapan(u: Ucapan) {
    await createClient().from("wishes").update({ tampil: !u.tampil }).eq("id", u.id);
    setUcapan((x) => x.map((y) => (y.id === u.id ? { ...y, tampil: !y.tampil } : y)));
  }

  async function hapusUcapan(u: Ucapan) {
    if (!confirm(`Hapus ucapan dari ${u.nama}?`)) return;
    await createClient().from("wishes").delete().eq("id", u.id);
    setUcapan((x) => x.filter((y) => y.id !== u.id));
  }

  // ---------- tampilan ----------
  if (memuat) return <p className="text-sm text-stone-500">Memuat...</p>;

  const hadir = rsvp.filter((r) => r.hadir);
  const totalOrang = hadir.reduce((s, r) => s + r.jumlah, 0);
  const statistik = [
    { label: "Tamu terdaftar", nilai: tamu.length },
    { label: "RSVP masuk", nilai: rsvp.length },
    { label: "Akan hadir (orang)", nilai: totalOrang },
    { label: "Tidak hadir", nilai: rsvp.length - hadir.length },
    ...(qrAktif ? [{ label: "Sudah check-in", nilai: tamu.filter((t) => t.checkin_at).length }] : []),
  ];
  const tombolKecil = "rounded-full border border-stone-300 px-3 py-1 text-xs hover:bg-stone-100";

  return (
    <div className="grid gap-6">
      <div>
        <Link href={`/admin/${id}`} className="text-sm text-stone-500 hover:text-stone-900">
          ← Kembali ke edit
        </Link>
        <h1 className="text-2xl font-semibold">Tamu &amp; RSVP · {judul}</h1>
      </div>

      {info && <p className="rounded-xl bg-green-50 px-4 py-2 text-sm text-green-800">{info}</p>}

      <div className={`grid grid-cols-2 gap-3 ${qrAktif ? "sm:grid-cols-5" : "sm:grid-cols-4"}`}>
        {statistik.map((s) => (
          <div key={s.label} className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-2xl font-semibold">{s.nilai}</p>
            <p className="text-xs text-stone-500">{s.label}</p>
          </div>
        ))}
      </div>

      {qrAktif && (
        <Kartu judul="Check-in di lokasi">
          <p className="text-sm text-stone-500">
            Buat PIN, lalu kirim link pemindai dan PIN-nya ke penerima tamu. Mereka membukanya di HP saat acara.
          </p>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <label className="grid gap-1 text-sm">
              <span className="text-stone-600">PIN (4–8 digit)</span>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
                inputMode="numeric"
                className="w-40 rounded-xl border border-stone-300 px-3 py-2 text-sm tracking-[0.3em]"
              />
            </label>
            <button onClick={simpanPin} className="rounded-full bg-stone-900 px-5 py-2 text-sm text-stone-50">
              Simpan PIN
            </button>
            <button onClick={salinLinkPemindai} className={tombolKecil}>
              Salin link pemindai
            </button>
            <Link href={`/checkin/${slug}`} target="_blank" className={tombolKecil}>
              Buka pemindai
            </Link>
          </div>
        </Kartu>
      )}

      <Kartu judul="Tambah tamu">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
          placeholder={"Satu tamu per baris. Nomor WA opsional, pisahkan dengan koma:\nBapak Budi Santoso, 081234567890\nIbu Rina\nKeluarga Besar Siregar"}
          className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
        />
        <button
          onClick={tambahTamu}
          className="mt-3 rounded-full bg-stone-900 px-5 py-2 text-sm text-stone-50 hover:bg-stone-700"
        >
          Tambahkan
        </button>
      </Kartu>

      <Kartu
        judul={`Daftar tamu (${tamu.length})`}
        aksi={
          tamu.length > 0 && (
            <button onClick={salinSemua} className={tombolKecil}>
              Salin semua link
            </button>
          )
        }
      >
        {tamu.length === 0 && <p className="text-sm text-stone-400">Belum ada tamu.</p>}
        <div className="grid gap-2">
          {tamu.map((t) => (
            <div
              key={t.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 px-4 py-2"
            >
              <div>
                <p className="text-sm font-medium">
                  {t.nama}
                  {qrAktif && <span className="ml-2 font-mono text-xs text-stone-400">{t.kode}</span>}
                </p>
                <p className="text-xs text-stone-400">
                  {t.no_wa ? `+${t.no_wa}` : "Tanpa nomor WA"}
                  {qrAktif && t.checkin_at && (
                    <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-green-800">
                      Check-in {jam(t.checkin_at)}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => salinLink(t)} className={tombolKecil}>
                  Salin link
                </button>
                <button onClick={() => kirimWa(t)} className={tombolKecil}>
                  Kirim WA
                </button>
                <button onClick={() => hapusTamu(t)} className="px-2 text-xs text-red-600">
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </Kartu>

      <Kartu
        judul={`Konfirmasi kehadiran (${rsvp.length})`}
        aksi={
          rsvp.length > 0 && (
            <button onClick={unduhCsv} className={tombolKecil}>
              Unduh CSV
            </button>
          )
        }
      >
        {rsvp.length === 0 && <p className="text-sm text-stone-400">Belum ada RSVP.</p>}
        <div className="grid gap-2">
          {rsvp.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl border border-stone-200 px-4 py-2">
              <p className="text-sm">{r.nama}</p>
              <span
                className={`rounded-full px-3 py-1 text-xs ${
                  r.hadir ? "bg-green-100 text-green-800" : "bg-stone-100 text-stone-600"
                }`}
              >
                {r.hadir ? `Hadir · ${r.jumlah} orang` : "Tidak hadir"}
              </span>
            </div>
          ))}
        </div>
      </Kartu>

      <Kartu judul={`Ucapan (${ucapan.length})`}>
        {ucapan.length === 0 && <p className="text-sm text-stone-400">Belum ada ucapan.</p>}
        <div className="grid gap-2">
          {ucapan.map((u) => (
            <div
              key={u.id}
              className={`rounded-xl border border-stone-200 px-4 py-3 ${u.tampil ? "" : "opacity-50"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium">{u.nama}</p>
                  <p className="mt-1 whitespace-pre-line text-sm text-stone-600">{u.pesan}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => toggleUcapan(u)} className={tombolKecil}>
                    {u.tampil ? "Sembunyikan" : "Tampilkan"}
                  </button>
                  <button onClick={() => hapusUcapan(u)} className="px-2 text-xs text-red-600">
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Kartu>
    </div>
  );
}