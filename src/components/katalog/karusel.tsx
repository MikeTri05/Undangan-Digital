"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export default function Karusel({ label = "Template", children }: { label?: string; children: ReactNode }) {
  const items = Children.toArray(children);
  const n = items.length;
  const wadah = useRef<HTMLDivElement>(null);
  const [aktif, setAktif] = useState(0);
  const [luber, setLuber] = useState(false);

  const slides = () => Array.from(wadah.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  const ukur = useCallback(() => {
    const el = wadah.current;
    if (!el) return;
    setLuber(el.scrollWidth > el.clientWidth + 4);
    const tengah = el.scrollLeft + el.clientWidth / 2;
    let terdekat = 0;
    let jarak = Infinity;
    slides().forEach((s, i) => {
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - tengah);
      if (d < jarak) {
        jarak = d;
        terdekat = i;
      }
    });
    setAktif(terdekat);
  }, []);

  useEffect(() => {
    const el = wadah.current;
    if (!el) return;
    const awal = setTimeout(ukur, 0);
    el.addEventListener("scroll", ukur, { passive: true });
    window.addEventListener("resize", ukur);
    return () => {
      clearTimeout(awal);
      el.removeEventListener("scroll", ukur);
      window.removeEventListener("resize", ukur);
    };
  }, [ukur, n]);

  function geser(i: number) {
    const el = wadah.current;
    const s = slides()[Math.max(0, Math.min(n - 1, i))];
    if (!el || !s) return;
    el.scrollTo({ left: s.offsetLeft - (el.clientWidth - s.offsetWidth) / 2, behavior: "smooth" });
  }

  const panah =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-amber-300/40 bg-black/70 text-xl text-amber-200 shadow-lg backdrop-blur transition hover:bg-amber-300 hover:text-black disabled:pointer-events-none disabled:opacity-30 sm:flex";

  return (
    <div className="relative">
      <div
        ref={wadah}
        role="region"
        aria-label={label}
        className="relative snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="mx-auto flex w-max gap-6 px-[max(1.5rem,calc(50%-9rem))] sm:px-10">
          {items.map((item, i) => (
            <div key={i} data-slide className="shrink-0 snap-center">
              {item}
            </div>
          ))}
        </div>
      </div>

      {luber && (
        <>
          <button
            type="button"
            aria-label="Sebelumnya"
            onClick={() => geser(aktif - 1)}
            disabled={aktif === 0}
            className={`${panah} left-1`}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Berikutnya"
            onClick={() => geser(aktif + 1)}
            disabled={aktif === n - 1}
            className={`${panah} right-1`}
          >
            ›
          </button>

          <div className="mt-2 flex justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ke template ${i + 1}`}
                onClick={() => geser(i)}
                className={`h-2 rounded-full transition-all ${i === aktif ? "w-6 bg-amber-300" : "w-2 bg-white/25 hover:bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}