"use client";

import { useEffect, useState, type CSSProperties } from "react";

const MIRING = [-4, 3, -2, 5, -3, 2];

export default function GaleriPolaroid({ foto }: { foto: string[] }) {
  const [buka, setBuka] = useState<number | null>(null);
  const n = foto.length;
  const terbuka = buka !== null;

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

  return (
    <>
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-x-5 gap-y-10 px-4 sm:grid-cols-3 sm:gap-x-8">
        {foto.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setBuka(i)}
            aria-label="Perbesar foto"
            style={{ "--miring": `${MIRING[i % MIRING.length]}deg` } as CSSProperties}
            className="relative rotate-[var(--miring)] bg-white p-2.5 pb-9 shadow-[0_10px_24px_-10px_rgba(74,64,54,0.5)] transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105"
          >
            <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-3 bg-[#e8d5cf]/85 shadow-sm" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>

      {buka !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setBuka(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={foto[buka]}
            alt=""
            className="max-h-[80vh] max-w-full border-[10px] border-b-[40px] border-white object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setBuka(null)}
            className="absolute right-4 top-4 h-10 w-10 text-3xl text-white"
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
                className="absolute left-2 top-1/2 -translate-y-1/2 px-3 py-6 text-4xl text-white"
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
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-6 text-4xl text-white"
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}