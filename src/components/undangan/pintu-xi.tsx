"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useMusikLatar } from "./musik";
import { Lentera } from "@/templates/ornamen-chindo";

type Props = {
  atas: ReactNode;
  bawah: ReactNode;
  fontXi: string;
  musik?: string;
  children: ReactNode;
};

type Tahap = "tutup" | "membuka" | "terbuka";

function DaunPintu({ sisi, fontXi }: { sisi: "kiri" | "kanan"; fontXi: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(90deg,#7d0d12,#a3121a_40%,#a3121a_60%,#7d0d12)]">
      <div className="absolute inset-3 border-2 border-[#d9a441]/70 sm:inset-5" />
      <div className="absolute inset-6 bg-[radial-gradient(circle,#e8c26a_0_4px,transparent_5px)] opacity-50 [background-size:44px_44px] sm:inset-9" />
      <span
        className={`${fontXi} absolute top-1/2 -translate-y-1/2 text-[7rem] leading-none text-[#f3d27a] drop-shadow-lg sm:text-[10rem] ${
          sisi === "kiri" ? "right-1" : "left-1"
        }`}
      >
        喜
      </span>
    </div>
  );
}

export default function PintuXi({ atas, bawah, fontXi, musik, children }: Props) {
  const [tahap, setTahap] = useState<Tahap>("tutup");
  const m = useMusikLatar();
  const terbuka = tahap === "terbuka";
  const tertutup = tahap === "tutup";

  useEffect(() => {
    document.body.style.overflow = terbuka ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [terbuka]);

  function buka() {
    if (!tertutup) return;
    setTahap("membuka");
    m.putar();
    setTimeout(() => {
      window.scrollTo({ top: 0 });
      setTahap("terbuka");
    }, 1500);
  }

  return (
    <>
      {musik && (
        <audio
          ref={m.audioRef}
          src={musik}
          loop
          preload="auto"
          onPlay={() => m.setDiputar(true)}
          onPause={() => m.setDiputar(false)}
        />
      )}

      <div aria-hidden={terbuka} className={`fixed inset-0 z-50 overflow-hidden ${terbuka ? "pointer-events-none invisible" : ""}`}>
        <div
          className={`absolute inset-y-0 left-0 w-1/2 transition-transform duration-[1400ms] ease-in-out ${
            tertutup ? "" : "-translate-x-full"
          }`}
        >
          <DaunPintu sisi="kiri" fontXi={fontXi} />
        </div>
        <div
          className={`absolute inset-y-0 right-0 w-1/2 transition-transform duration-[1400ms] ease-in-out ${
            tertutup ? "" : "translate-x-full"
          }`}
        >
          <DaunPintu sisi="kanan" fontXi={fontXi} />
        </div>

        <div className={`absolute inset-0 transition-opacity duration-500 ${tertutup ? "" : "opacity-0"}`}>
          <Lentera className="ayun absolute left-[8%] top-0 h-20 w-14 sm:h-28 sm:w-20" />
          <Lentera className="ayun absolute right-[8%] top-0 h-16 w-12 [animation-delay:0.9s] sm:h-24 sm:w-16" />

          <div className="absolute inset-x-0 top-[14%] flex justify-center px-6">
            <div className="rounded-xl bg-[#7d0d12]/85 px-6 py-4 text-center text-[#f3d27a] shadow-lg backdrop-blur-sm">
              {atas}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-[8%] flex flex-col items-center px-6">
            <div className="rounded-xl bg-[#7d0d12]/85 px-6 py-3 text-center text-[#f3d27a] shadow-lg backdrop-blur-sm">
              {bawah}
            </div>
            <button
              type="button"
              onClick={buka}
              className="mt-4 rounded-lg bg-[#d9a441] px-8 py-3 text-xs font-bold uppercase tracking-[0.3em] text-[#7d0d12] shadow-lg transition hover:bg-[#f3d27a]"
            >
              Buka Undangan
            </button>
          </div>
        </div>
      </div>

      {children}

      {musik && terbuka && (
        <button
          type="button"
          onClick={m.toggle}
          aria-label={m.diputar ? "Jeda musik" : "Putar musik"}
          className={`fixed bottom-5 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#d9a441] bg-[#b0151c] shadow-[0_8px_20px_-6px_rgba(125,13,18,0.7)] transition ${
            m.diputar ? "" : "opacity-60"
          }`}
        >
          <span
            className={`${fontXi} text-xl leading-none text-[#f3d27a] ${
              m.diputar ? "animate-[spin_8s_linear_infinite]" : ""
            }`}
          >
            囍
          </span>
        </button>
      )}
    </>
  );
}