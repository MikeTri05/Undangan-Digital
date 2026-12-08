"use client";

import { useState } from "react";

type Item = { id: string; label: string };

export default function MenuSurat({ items, fontTangan }: { items: Item[]; fontTangan: string }) {
  const [buka, setBuka] = useState(false);

  function lompat(id: string) {
    setBuka(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 150);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setBuka(true)}
        aria-label="Buka daftar isi"
        className="fixed right-5 top-0 z-40 flex h-16 w-11 flex-col items-center justify-end bg-[#c99a92] pb-4 text-white shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M5 7h14M5 12h14M5 17h10" />
        </svg>
      </button>

      {buka && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-[#4a4036]/40 backdrop-blur-sm sm:items-center"
          onClick={() => setBuka(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-t-3xl bg-[#fffdf8] bg-[repeating-linear-gradient(transparent,transparent_39px,#e8dfd2_40px)] px-7 pb-10 pt-6 shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between">
              <p className={`${fontTangan} text-4xl text-[#c99a92]`}>Daftar Isi</p>
              <button type="button" onClick={() => setBuka(false)} aria-label="Tutup" className="text-2xl text-[#4a4036]/60">
                ×
              </button>
            </div>
            <ol className="mt-2">
              {items.map((it, i) => (
                <li key={it.id}>
                  <button
                    type="button"
                    onClick={() => lompat(it.id)}
                    className={`${fontTangan} flex h-10 w-full items-baseline gap-3 text-left text-2xl text-[#4a4036] transition hover:translate-x-1 hover:text-[#7d8f69]`}
                  >
                    <span className="text-base text-[#7d8f69]">{String(i + 1).padStart(2, "0")}</span>
                    {it.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </>
  );
}