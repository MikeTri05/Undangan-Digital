"use client";

import { useState } from "react";

// gelap = pakai warna tema undangan (emas di Elegan, sage di Floral)
type Props = { teks: string; gelap?: boolean; label?: string };

export default function CopyButton({ teks, gelap = false, label = "Salin nomor" }: Props) {
  const [tersalin, setTersalin] = useState(false);

  async function salin() {
    try {
      await navigator.clipboard.writeText(teks);
      setTersalin(true);
      setTimeout(() => setTersalin(false), 2000);
    } catch {
      // browser menolak akses clipboard, abaikan
    }
  }

  const cls = gelap
    ? "mt-5 rounded-full border border-[var(--u-aksen,#d4af61)]/50 px-5 py-1.5 text-[11px] uppercase tracking-[0.25em] text-[var(--u-aksen-terang,#f0d68c)] transition hover:bg-[var(--u-aksen,#d4af61)] hover:text-[var(--u-tombol-teks,#0f0d0a)]"
    : "mt-3 rounded-full border border-stone-300 px-4 py-1.5 text-sm hover:bg-stone-100";

  return (
    <button type="button" onClick={salin} className={cls}>
      {tersalin ? "Tersalin ✓" : label}
    </button>
  );
}