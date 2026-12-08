"use client";

import { useEffect, useRef, useState } from "react";

export default function GaleriGeser({ foto }: { foto: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [aktif, setAktif] = useState(0);
  const disentuh = useRef(0);
  const terlihat = useRef(false);

  function keFoto(j: number) {
    const el = ref.current;
    const kartu = el?.children[j] as HTMLElement | undefined;
    if (!el || !kartu) return;
    el.scrollTo({ left: kartu.offsetLeft - (el.clientWidth - kartu.clientWidth) / 2, behavior: "smooth" });
  }

  // Tandai foto yang sedang di tengah
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAktif(Number((e.target as HTMLElement).dataset.indeks));
        });
      },
      { root: el, threshold: 0.6 }
    );
    Array.from(el.children).forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, [foto.length]);

  // Berjalan otomatis saat terlihat dan tidak sedang disentuh
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      terlihat.current = e.isIntersecting;
    });
    obs.observe(el);
    const interval = setInterval(() => {
      if (!terlihat.current || Date.now() - disentuh.current < 6000) return;
      setAktif((a) => {
        const berikut = (a + 1) % foto.length;
        keFoto(berikut);
        return a;
      });
    }, 4000);
    return () => {
      obs.disconnect();
      clearInterval(interval);
    };
  }, [foto.length]);

  return (
    <div>
      <div
        ref={ref}
        onPointerDown={() => (disentuh.current = Date.now())}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[10%] pb-4 [scrollbar-width:none] sm:px-[20%]"
      >
        {foto.map((src, j) => (
          <div
            key={src}
            data-indeks={j}
            className={`w-[80%] shrink-0 snap-center border-4 transition duration-500 sm:w-[60%] ${
              j === aktif ? "border-[#e0a526]" : "scale-95 border-transparent opacity-60"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]" />
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {foto.map((src, j) => (
          <button
            key={src}
            type="button"
            aria-label={`Foto ${j + 1}`}
            onClick={() => {
              disentuh.current = Date.now();
              keFoto(j);
            }}
            className={`h-2.5 rotate-45 transition-all ${j === aktif ? "w-2.5 bg-[#e0a526]" : "w-2.5 bg-[#f5ead8]/30"}`}
          />
        ))}
      </div>
    </div>
  );
}