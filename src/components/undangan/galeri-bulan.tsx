"use client";

import { useEffect, useRef, useState } from "react";

export default function GaleriBulan({ foto }: { foto: string[] }) {
  const [aktif, setAktif] = useState(0);
  const disentuh = useRef(0);
  const n = foto.length;

  useEffect(() => {
    const interval = setInterval(() => {
      if (Date.now() - disentuh.current < 8000) return;
      setAktif((a) => (a + 1) % n);
    }, 4500);
    return () => clearInterval(interval);
  }, [n]);

  function pilih(j: number) {
    disentuh.current = Date.now();
    setAktif(j);
  }

  return (
    <div>
      <div className="relative mx-auto aspect-square w-72 overflow-hidden rounded-full border-[10px] border-[#b0151c] shadow-[0_0_0_4px_#d9a441,0_24px_48px_-20px_rgba(59,26,18,0.6)] sm:w-96">
        {foto.map((src, j) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              j === aktif ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="mx-auto mt-8 flex max-w-md flex-wrap justify-center gap-3 px-4">
        {foto.map((src, j) => (
          <button
            key={src}
            type="button"
            aria-label={`Foto ${j + 1}`}
            onClick={() => pilih(j)}
            className={`h-12 w-12 overflow-hidden rounded-full border-2 transition ${
              j === aktif ? "scale-110 border-[#b0151c]" : "border-[#e3cfa8] opacity-60 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}