"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export type Ucapan = { id: string; nama: string; pesan: string };

type Props = { slug: string; tamu?: string; awal: Ucapan[] };

export default function Wishes({ slug, tamu, awal }: Props) {
  const [daftar, setDaftar] = useState<Ucapan[]>(awal);
  const [nama, setNama] = useState(tamu ?? "");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [gagal, setGagal] = useState(false);

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!nama.trim() || !pesan.trim()) return;

    setLoading(true);
    setGagal(false);
    const supabase = createClient();
    const { error } = await supabase.rpc("kirim_ucapan", {
      p_slug: slug,
      p_nama: nama,
      p_pesan: pesan,
    });
    setLoading(false);

    if (error) {
      setGagal(true);
      return;
    }
    setDaftar([{ id: `baru-${Date.now()}`, nama: nama.trim(), pesan: pesan.trim() }, ...daftar]);
    setPesan("");
  }

  return (
    <div className="mx-auto mt-8 max-w-md text-left">
      <form onSubmit={kirim} className="grid gap-3">
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama"
          maxLength={80}
          required
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm"
        />
        <textarea
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis doa dan ucapan..."
          maxLength={500}
          rows={3}
          required
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-stone-900 px-5 py-2.5 text-sm text-stone-50 hover:bg-stone-700 disabled:opacity-60"
        >
          {loading ? "Mengirim..." : "Kirim ucapan"}
        </button>
        {gagal && <p className="text-center text-sm text-red-600">Gagal mengirim, silakan coba lagi.</p>}
      </form>

      <div className="mt-8 grid max-h-96 gap-3 overflow-y-auto">
        {daftar.length === 0 && (
          <p className="text-center text-sm text-stone-400">Jadilah yang pertama memberi ucapan.</p>
        )}
        {daftar.map((u) => (
          <div key={u.id} className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-sm font-semibold">{u.nama}</p>
            <p className="mt-1 whitespace-pre-line text-sm text-stone-600">{u.pesan}</p>
          </div>
        ))}
      </div>
    </div>
  );
}