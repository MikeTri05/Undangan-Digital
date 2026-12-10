"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { GAYA } from "./gaya";
import { useModeDemo } from "./mode-demo";

type Status = "idle" | "loading" | "sukses" | "gagal";
type Props = { slug: string; tamu?: string; gelap?: boolean; varian?: keyof typeof GAYA };

export default function RsvpForm({ slug, tamu, gelap = false, varian }: Props) {
  const g = GAYA[varian ?? (gelap ? "gelap" : "terang")];
  const demo = useModeDemo();
  const [nama, setNama] = useState(tamu ?? "");
  const [hadir, setHadir] = useState(true);
  const [jumlah, setJumlah] = useState(1);
  const [status, setStatus] = useState<Status>("idle");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!nama.trim()) return;

    setStatus("loading");

    if (demo) {
      // Mode demo: hanya simulasi, tidak ada yang dikirim ke database
      await new Promise((r) => setTimeout(r, 600));
      setStatus("sukses");
      return;
    }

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
      <div className={`mx-auto mt-10 max-w-md text-center ${g.kotak}`}>
        <p>Terima kasih, konfirmasi Anda sudah kami terima.</p>
        {demo && (
          <p className={`mt-3 text-xs ${g.redup}`}>Ini undangan contoh, jadi konfirmasi tidak benar-benar disimpan.</p>
        )}
      </div>
    );
  }

  const pilihan = (aktif: boolean) =>
    `${g.pilihan} border px-4 py-2 text-sm transition ${aktif ? g.aktif : g.pasif}`;

  return (
    <form onSubmit={kirim} className="mx-auto mt-10 grid max-w-md gap-6 text-left">
      <label className="grid gap-2">
        <span className={g.label}>Nama</span>
        <input value={nama} onChange={(e) => setNama(e.target.value)} maxLength={80} required className={g.input} />
      </label>

      <div className="grid gap-2">
        <span className={g.label}>Kehadiran</span>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setHadir(true)} className={pilihan(hadir)}>
            Hadir
          </button>
          <button type="button" onClick={() => setHadir(false)} className={pilihan(!hadir)}>
            Tidak hadir
          </button>
        </div>
      </div>

      {hadir && (
        <label className="grid gap-2">
          <span className={g.label}>Jumlah orang</span>
          <select value={jumlah} onChange={(e) => setJumlah(Number(e.target.value))} className={g.input}>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} orang
              </option>
            ))}
          </select>
        </label>
      )}

      <button type="submit" disabled={status === "loading"} className={g.tombol}>
        {status === "loading" ? "Mengirim..." : "Kirim konfirmasi"}
      </button>

      {demo && <p className={`text-center text-xs ${g.redup}`}>Mode demo · data tidak disimpan</p>}
      {status === "gagal" && <p className={`text-center ${g.galat}`}>Gagal mengirim, silakan coba lagi.</p>}
    </form>
  );
}