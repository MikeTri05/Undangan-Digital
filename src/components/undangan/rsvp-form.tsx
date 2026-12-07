"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Status = "idle" | "loading" | "sukses" | "gagal";

export default function RsvpForm({ slug, tamu }: { slug: string; tamu?: string }) {
  const [nama, setNama] = useState(tamu ?? "");
  const [hadir, setHadir] = useState(true);
  const [jumlah, setJumlah] = useState(1);
  const [status, setStatus] = useState<Status>("idle");

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!nama.trim()) return;

    setStatus("loading");
    const supabase = createClient();
    const { error } = await supabase.rpc("kirim_rsvp", {
      p_slug: slug,
      p_nama: nama,
      p_hadir: hadir,
      p_jumlah: hadir ? jumlah : 1,
    });
    setStatus(error ? "gagal" : "sukses");
  }

  if (status === "sukses") {
    return (
      <p className="mx-auto mt-8 max-w-md rounded-2xl bg-white p-6 text-stone-600">
        Terima kasih, konfirmasi Anda sudah kami terima.
      </p>
    );
  }

  const pilihan = (aktif: boolean) =>
    `rounded-xl border px-4 py-2 text-sm ${
      aktif ? "border-stone-900 bg-stone-900 text-stone-50" : "border-stone-300 bg-white"
    }`;

  return (
    <form onSubmit={kirim} className="mx-auto mt-8 grid max-w-md gap-4 text-left">
      <label className="grid gap-1 text-sm">
        Nama
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          maxLength={80}
          required
          className="rounded-xl border border-stone-300 bg-white px-4 py-2"
        />
      </label>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setHadir(true)} className={pilihan(hadir)}>
          Hadir
        </button>
        <button type="button" onClick={() => setHadir(false)} className={pilihan(!hadir)}>
          Tidak hadir
        </button>
      </div>

      {hadir && (
        <label className="grid gap-1 text-sm">
          Jumlah orang
          <select
            value={jumlah}
            onChange={(e) => setJumlah(Number(e.target.value))}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} orang
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-stone-900 px-5 py-3 text-stone-50 hover:bg-stone-700 disabled:opacity-60"
      >
        {status === "loading" ? "Mengirim..." : "Kirim konfirmasi"}
      </button>

      {status === "gagal" && (
        <p className="text-center text-sm text-red-600">Gagal mengirim, silakan coba lagi.</p>
      )}
    </form>
  );
}