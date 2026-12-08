"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Ucapan } from "./wishes";

const kartu = "pointer-events-auto w-full max-w-[320px] rounded-3xl bg-white p-5 text-left text-[#1d1d1f] shadow-xl";
const gradasiTeks = "bg-[linear-gradient(90deg,#f77737,#e1306c,#833ab4)] bg-clip-text text-transparent";
const tombolGradasi =
  "w-full rounded-xl bg-[linear-gradient(90deg,#f77737,#e1306c,#833ab4)] py-3 text-sm font-extrabold text-white disabled:opacity-60";
const inputCls = "w-full rounded-xl bg-[#f2f2f4] px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#e1306c]/40";

// ---------- countdown ----------
export function StikerHitungMundur({ tanggal, judul }: { tanggal: string; judul: string }) {
  const [sisa, setSisa] = useState<{ hari: number; jam: number; menit: number } | null>(null);

  useEffect(() => {
    const hitung = () => {
      const d = Math.max(0, new Date(tanggal).getTime() - Date.now());
      setSisa({
        hari: Math.floor(d / 86_400_000),
        jam: Math.floor(d / 3_600_000) % 24,
        menit: Math.floor(d / 60_000) % 60,
      });
    };
    const awal = setTimeout(hitung, 0);
    const interval = setInterval(hitung, 30_000);
    return () => {
      clearTimeout(awal);
      clearInterval(interval);
    };
  }, [tanggal]);

  const kotak = [
    { label: "hari", nilai: sisa?.hari },
    { label: "jam", nilai: sisa?.jam },
    { label: "menit", nilai: sisa?.menit },
  ];

  return (
    <div className="w-full max-w-[300px] rounded-3xl bg-white p-5 text-center text-[#1d1d1f] shadow-xl">
      <p className="text-[11px] font-bold uppercase tracking-widest text-[#8a8a8e]">{judul}</p>
      <div className="mt-3 flex justify-center gap-5">
        {kotak.map((k) => (
          <div key={k.label}>
            <p className={`text-4xl font-extrabold tabular-nums ${gradasiTeks}`}>{k.nilai ?? "--"}</p>
            <p className="text-[10px] font-semibold uppercase text-[#8a8a8e]">{k.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- polling RSVP ----------
export function StikerRsvp({ slug, tamu }: { slug: string; tamu?: string }) {
  const [hadir, setHadir] = useState<boolean | null>(null);
  const [nama, setNama] = useState(tamu ?? "");
  const [jumlah, setJumlah] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "sukses" | "gagal">("idle");

  async function kirim() {
    if (!nama.trim() || hadir === null) return;
    setStatus("loading");
    const { error } = await createClient().rpc("kirim_rsvp", {
      p_slug: slug,
      p_nama: nama,
      p_hadir: hadir,
      p_jumlah: hadir ? jumlah : 1,
    });
    setStatus(error ? "gagal" : "sukses");
  }

  if (status === "sukses") {
    return (
      <div className={`${kartu} text-center`}>
        <p className="text-4xl">🤍</p>
        <p className="mt-2 text-lg font-extrabold">Terima kasih!</p>
        <p className="text-sm text-[#555]">Konfirmasimu sudah kami terima.</p>
      </div>
    );
  }

  const opsi = (nilai: boolean, label: string) => (
    <button
      type="button"
      onClick={() => setHadir(nilai)}
      className={`w-full rounded-xl border-2 py-3 text-sm font-bold transition ${
        hadir === nilai ? "border-[#e1306c] bg-[#e1306c]/10 text-[#e1306c]" : "border-[#ececef] text-[#1d1d1f]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className={kartu}>
      <p className="text-center text-lg font-extrabold">Kamu bisa datang?</p>
      <div className="mt-4 grid gap-2">
        {opsi(true, "Hadir 🙌")}
        {opsi(false, "Berhalangan 🙏")}
      </div>

      {hadir !== null && (
        <div className="mt-4 grid gap-3">
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama kamu" maxLength={80} className={inputCls} />
          {hadir && (
            <div className="flex items-center justify-between rounded-xl bg-[#f2f2f4] px-4 py-2">
              <span className="text-sm">Jumlah orang</span>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setJumlah((j) => Math.max(1, j - 1))} className="h-8 w-8 rounded-full bg-white font-bold shadow">
                  −
                </button>
                <span className="w-4 text-center font-bold">{jumlah}</span>
                <button type="button" onClick={() => setJumlah((j) => Math.min(10, j + 1))} className="h-8 w-8 rounded-full bg-white font-bold shadow">
                  +
                </button>
              </div>
            </div>
          )}
          <button type="button" onClick={kirim} disabled={status === "loading" || !nama.trim()} className={tombolGradasi}>
            {status === "loading" ? "Mengirim..." : "Kirim"}
          </button>
          {status === "gagal" && <p className="text-center text-xs text-red-600">Gagal mengirim, coba lagi.</p>}
        </div>
      )}
    </div>
  );
}

// ---------- pertanyaan / ucapan ----------
export function StikerUcapan({ slug, tamu, awal }: { slug: string; tamu?: string; awal: Ucapan[] }) {
  const [daftar, setDaftar] = useState<Ucapan[]>(awal);
  const [nama, setNama] = useState(tamu ?? "");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [gagal, setGagal] = useState(false);

  async function kirim() {
    if (!nama.trim() || !pesan.trim()) return;
    setLoading(true);
    setGagal(false);
    const { error } = await createClient().rpc("kirim_ucapan", { p_slug: slug, p_nama: nama, p_pesan: pesan });
    setLoading(false);
    if (error) {
      setGagal(true);
      return;
    }
    setDaftar([{ id: `baru-${Date.now()}`, nama: nama.trim(), pesan: pesan.trim() }, ...daftar]);
    setPesan("");
  }

  return (
    <div className="grid w-full max-w-[320px] gap-3">
      <div className={kartu}>
        <p className="text-center text-lg font-extrabold">Kirim doa untuk kami ✨</p>
        <div className="mt-3 grid gap-2">
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama" maxLength={80} className={inputCls} />
          <textarea
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            placeholder="Ketik doa & ucapan..."
            maxLength={500}
            rows={2}
            className={inputCls}
          />
          <button type="button" onClick={kirim} disabled={loading} className={tombolGradasi}>
            {loading ? "Mengirim..." : "Kirim"}
          </button>
          {gagal && <p className="text-center text-xs text-red-600">Gagal mengirim, coba lagi.</p>}
        </div>
      </div>

      {daftar.length > 0 && (
        <div className="pointer-events-auto grid max-h-48 gap-2 overflow-y-auto pr-1">
          {daftar.map((u) => (
            <div key={u.id} className="rounded-2xl bg-white/90 px-4 py-2.5 text-left text-[#1d1d1f] shadow backdrop-blur">
              <p className="text-xs font-extrabold">{u.nama}</p>
              <p className="whitespace-pre-line text-sm">{u.pesan}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}