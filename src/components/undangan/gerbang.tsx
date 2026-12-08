"use client";

import { useEffect, useState, type ReactNode } from "react";

export default function Gerbang({ sampul, children }: { sampul: ReactNode; children: ReactNode }) {
  const [terbuka, setTerbuka] = useState(false);

  useEffect(() => {
    document.body.style.overflow = terbuka ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [terbuka]);

  function buka() {
    window.scrollTo({ top: 0 });
    setTerbuka(true);
  }

  return (
    <>
      <div
        aria-hidden={terbuka}
        className={`fixed inset-0 z-50 transition-[opacity,transform] duration-[1200ms] ease-in-out ${
          terbuka ? "pointer-events-none -translate-y-full opacity-0" : ""
        }`}
      >
        {sampul}
        <button
          type="button"
          onClick={buka}
          className="absolute bottom-[10%] left-1/2 -translate-x-1/2 rounded-full border border-[#d4af61]/60 bg-[#0f0d0a]/60 px-8 py-3 text-xs uppercase tracking-[0.3em] text-[#f0d68c] backdrop-blur transition hover:bg-[#d4af61] hover:text-[#0f0d0a]"
        >
          Buka Undangan
        </button>
      </div>
      {children}
    </>
  );
}