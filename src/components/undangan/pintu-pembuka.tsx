"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useMusikLatar, TombolMusik } from "./musik";

type Tahap = "tutup" | "membuka" | "terbuka";

function DaunPintu({ sisi }: { sisi: "kiri" | "kanan" }) {
  return (
    <div className="absolute inset-0 border-[6px] border-[#3b0a0a] bg-[#7a1616] bg-[linear-gradient(90deg,rgba(0,0,0,0.3),transparent_15%,transparent_85%,rgba(0,0,0,0.3))]">
      <div className="absolute inset-4 border-2 border-[#e0a526]/70" />
      <div className="absolute inset-7 border border-[#e0a526]/40 bg-[repeating-linear-gradient(45deg,transparent,transparent_14px,rgba(224,165,38,0.14)_14px,rgba(224,165,38,0.14)_16px),repeating-linear-gradient(-45deg,transparent,transparent_14px,rgba(224,165,38,0.14)_14px,rgba(224,165,38,0.14)_16px)]" />
      <span
        className={`absolute top-1/2 h-20 w-3 -translate-y-1/2 rounded-full bg-[#e0a526] shadow ${
          sisi === "kiri" ? "right-6" : "left-6"
        }`}
      />
    </div>
  );
}

export default function PintuPembuka({
  sampul,
  musik,
  children,
}: {
  sampul: ReactNode;
  musik?: string;
  children: ReactNode;
}) {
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
    }, 1600);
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

      <div
        aria-hidden={terbuka}
        className={`fixed inset-0 z-50 overflow-hidden [perspective:1600px] ${terbuka ? "pointer-events-none invisible" : ""}`}
      >
        <div
          className={`absolute inset-y-0 left-0 w-1/2 origin-left transition-transform duration-[1400ms] ease-in-out ${
            tertutup ? "" : "[transform:rotateY(-105deg)]"
          }`}
        >
          <DaunPintu sisi="kiri" />
        </div>
        <div
          className={`absolute inset-y-0 right-0 w-1/2 origin-right transition-transform duration-[1400ms] ease-in-out ${
            tertutup ? "" : "[transform:rotateY(105deg)]"
          }`}
        >
          <DaunPintu sisi="kanan" />
        </div>

        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
            tertutup ? "" : "opacity-0"
          }`}
        >
          {sampul}
          <button
            type="button"
            onClick={buka}
            className="mt-8 bg-[#e0a526] px-8 py-3 text-xs font-bold uppercase tracking-[0.3em] text-[#141010] shadow-lg transition hover:bg-[#f3c45a]"
          >
            Buka Pintu
          </button>
        </div>
      </div>

      {children}

      {musik && terbuka && <TombolMusik diputar={m.diputar} onClick={m.toggle} />}
    </>
  );
}