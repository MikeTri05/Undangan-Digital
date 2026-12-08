"use client";

import { useEffect, useState } from "react";
import { Lentera } from "@/templates/ornamen-chindo";

export type ItemLentera = { id: string; label: string; hanzi: string };

export default function NavLentera({ items, fontHanzi }: { items: ItemLentera[]; fontHanzi: string }) {
  const [buka, setBuka] = useState(false);
  const [tampil, setTampil] = useState(false);
  const [aktif, setAktif] = useState<string | null>(null);
  const kunci = items.map((i) => i.id).join(",");

  useEffect(() => {
    const onScroll = () => {
      const lewat = window.scrollY > window.innerHeight * 0.5;
      setTampil(lewat);
      if (!lewat) setBuka(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entri) => {
        for (const e of entri) if (e.isIntersecting) setAktif(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    kunci.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [kunci]);

  useEffect(() => {
    if (!buka) return;
    const tutup = (e: KeyboardEvent) => e.key === "Escape" && setBuka(false);
    window.addEventListener("keydown", tutup);
    return () => window.removeEventListener("keydown", tutup);
  }, [buka]);

  function lompat(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setBuka(false);
  }

  return (
    <>
      {buka && <div className="fixed inset-0 z-30" onClick={() => setBuka(false)} aria-hidden="true" />}

      <div
        className={`fixed right-3 top-0 z-40 flex flex-col items-center transition-transform duration-500 sm:right-6 ${
          tampil ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <span className="h-4 w-px bg-[#d9a441]" />
        <button
          type="button"
          onClick={() => setBuka((b) => !b)}
          aria-expanded={buka}
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          className={`h-20 w-14 drop-shadow-lg ${buka ? "" : "ayun"}`}
        >
          <Lentera className="h-full w-full">
            <span className={`${fontHanzi} text-sm font-bold leading-tight text-[#f3d27a] [writing-mode:vertical-rl]`}>
              {buka ? "关" : "目录"}
            </span>
          </Lentera>
        </button>

        <div
          className={`flex flex-col items-center overflow-hidden transition-all duration-500 ease-out ${
            buka ? "max-h-[75vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mt-2 h-2.5 w-24 rounded-full bg-[#7d0d12] shadow" />
          <nav className="max-h-[65vh] w-20 overflow-y-auto bg-[linear-gradient(180deg,#b0151c,#8f1016)] py-2 shadow-xl">
            {items.map((it) => {
              const on = aktif === it.id;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => lompat(it.id)}
                  className="flex w-full flex-col items-center gap-1 py-2"
                >
                  <span
                    className={`${fontHanzi} flex h-12 w-11 flex-col items-center justify-center rounded-md border text-[15px] font-bold leading-[1.1] transition ${
                      on
                        ? "border-[#f3d27a] bg-[#f3d27a] text-[#8f1016]"
                        : "border-[#f3d27a]/60 text-[#f3d27a] hover:bg-[#f3d27a]/15"
                    }`}
                  >
                    {[...it.hanzi].map((h, i) => (
                      <span key={i}>{h}</span>
                    ))}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.15em] text-[#fbf3e4]/85">{it.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="h-2.5 w-24 rounded-full bg-[#7d0d12] shadow" />
        </div>
      </div>
    </>
  );
}