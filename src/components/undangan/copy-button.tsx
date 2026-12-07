"use client";

import { useState } from "react";

export default function CopyButton({ teks }: { teks: string }) {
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

  return (
    <button
      type="button"
      onClick={salin}
      className="mt-3 rounded-full border border-stone-300 px-4 py-1.5 text-sm hover:bg-stone-100"
    >
      {tersalin ? "Tersalin ✓" : "Salin nomor"}
    </button>
  );
}