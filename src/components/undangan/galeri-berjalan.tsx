"use client";

import { useEffect, useState } from "react";

export default function GaleriBerjalan({ foto }: { foto: string[] }) {
  const [buka, setBuka] = useState<number | null>(null);
  const n = foto.length;
  const terbuka = buka !== null;

  // Ulangi foto supaya baris selalu cukup panjang dan berputar mulus
  const ulang = Math.max(1, Math.ceil(8 / n));
  const dasar = Array.from({ length: ulang }, () => foto).flat();
  const baris1 = [...dasar, ...dasar];
  const balik = [...dasar].reverse();
  const baris2 = [...balik, ...balik];

  useEffect(() => {
    if (!terbuka) return;
    function tombol(e: KeyboardEvent) {
      if (e.key === "Escape") setBuka(null);
      if (e.key === "ArrowRight") setBuka((i) => (i === null ? i : (i + 1) % n));
      if (e.key === "ArrowLeft") setBuka((i) => (i === null ? i : (i - 1 + n) % n));
    }
    window.addEventListener("keydown", tombol);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tombol);
      document.body.style.overflow = "";
    };
  }, [terbuka, n]);

  function baris(data: string[], kelas: string) {
    return (
      <div className="marquee overflow-hidden">
        <div className={`flex w-max gap-3 ${kelas}`}>
          {data.map((src, j) => (
            <button
              key={j}
              type="button"
              onClick={() => setBuka(foto.indexOf(src))}
              className="h-56 w-40 shrink-0 overflow-hidden border border-[var(--u-aksen,#d4af61)]/20 sm:h-72 sm:w-52"
              aria-label="Perbesar foto"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover transition duration-700 hover:scale-110" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-3">
        {baris(baris1, "marquee-kiri")}
        {baris(baris2, "marquee-kanan")}
      </div>
      <p className="mt-6 text-center text-[11px] tracking-[0.2em] text-[var(--u-teks,#efe6d2)]/40">Ketuk foto untuk memperbesar</p>

      {buka !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setBuka(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={foto[buka]}
            alt=""
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setBuka(null)}
            className="absolute right-4 top-4 h-10 w-10 text-3xl text-[var(--u-lightbox,#f0d68c)]"
          >
            ×
          </button>
          {n > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={(e) => {
                  e.stopPropagation();
                  setBuka((buka - 1 + n) % n);
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 px-3 py-6 text-4xl text-[var(--u-lightbox,#f0d68c)]"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={(e) => {
                  e.stopPropagation();
                  setBuka((buka + 1) % n);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-6 text-4xl text-[var(--u-lightbox,#f0d68c)]"
              >
                ›
              </button>
            </>
          )}
          <p className="absolute bottom-6 text-xs tracking-[0.3em] text-white/60">
            {buka + 1} / {n}
          </p>
        </div>
      )}
    </>
  );
}