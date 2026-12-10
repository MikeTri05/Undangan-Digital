"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { GAYA } from "./gaya";
import { useModeDemo } from "./mode-demo";

export type Ucapan = { id: string; nama: string; pesan: string };

type Props = { slug: string; tamu?: string; awal: Ucapan[]; gelap?: boolean; varian?: keyof typeof GAYA };

export default function Wishes({ slug, tamu, awal, gelap = false, varian }: Props) {
  const g = GAYA[varian ?? (gelap ? "gelap" : "terang")];
  const demo = useModeDemo();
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

    if (demo) {
      // Mode demo: ucapan hanya tampil di layar pengunjung ini
      await new Promise((r) => setTimeout(r, 600));
    } else {
      const { error } = await createClient().rpc("kirim_ucapan", {
        p_slug: slug,
        p_nama: nama,
        p_pesan: pesan,
      });
      if (error) {
        setLoading(false);
        setGagal(true);
        return;
      }
    }

    setLoading(false);
    setDaftar([{ id: `baru-${Date.now()}`, nama: nama.trim(), pesan: pesan.trim() }, ...daftar]);
    setPesan("");
  }

  return (
    <div className="mx-auto mt-10 max-w-md text-left">
      <form onSubmit={kirim} className="grid gap-5">
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama"
          maxLength={80}
          required
          className={g.input}
        />
        <textarea
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis doa dan ucapan..."
          maxLength={500}
          rows={3}
          required
          className={g.input}
        />
        <button type="submit" disabled={loading} className={g.tombol}>
          {loading ? "Mengirim..." : "Kirim ucapan"}
        </button>
        {demo && <p className={`text-center text-xs ${g.redup}`}>Mode demo · data tidak disimpan</p>}
        {gagal && <p className={`text-center ${g.galat}`}>Gagal mengirim, silakan coba lagi.</p>}
      </form>

      <div className="mt-10 grid max-h-[28rem] gap-3 overflow-y-auto pr-1">
        {daftar.length === 0 && <p className={`text-center ${g.redup}`}>Jadilah yang pertama memberi ucapan.</p>}
        {daftar.map((u) => (
          <div key={u.id} className={g.item}>
            <p className={g.nama}>{u.nama}</p>
            <p className={`mt-1 whitespace-pre-line ${g.pesan}`}>{u.pesan}</p>
          </div>
        ))}
      </div>
    </div>
  );
}