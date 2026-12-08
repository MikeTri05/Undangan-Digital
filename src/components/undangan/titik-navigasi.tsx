"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

export default function TitikNavigasi({ items }: { items: Item[] }) {
  const [aktif, setAktif] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAktif(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label="Navigasi" className="fixed right-2 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-3 sm:right-4">
      {items.map((it) => {
        const nyala = aktif === it.id;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => document.getElementById(it.id)?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center justify-end gap-2"
            aria-label={it.label}
          >
            <span
              className={`bg-[#141010]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#e0a526] transition ${
                nyala ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              {it.label}
            </span>
            <span
              className={`rotate-45 border border-[#e0a526] transition-all ${
                nyala ? "h-3.5 w-3.5 bg-[#e0a526]" : "h-2.5 w-2.5 bg-[#141010]/60"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}