"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useMusikLatar, TombolMusik } from "./musik";
import { Crest } from "@/templates/ornamen-nias";

type Props = {
  inisial: string;
  fontInisial: string;
  sampul: ReactNode;
  musik?: string;
  children: ReactNode;
};

type Tahap = "tutup" | "membuka" | "terbuka";

export default function CrestPembuka({ inisial, fontInisial, sampul, musik, children }: Props) {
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
    }, 1200);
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
        className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0b0908] transition-opacity duration-1000 ${
          tertutup ? "" : "pointer-events-none opacity-0"
        } ${terbuka ? "invisible" : ""}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,18,25,0.45),transparent_65%)]" />

        <div
          className={`relative flex flex-col items-center px-6 text-center transition-transform duration-1000 ${
            tertutup ? "" : "scale-110"
          }`}
        >
          <div className="relative h-56 w-56 sm:h-64 sm:w-64">
            <Crest animasi className="h-full w-full" />
            <span className="muncul-tunda absolute inset-x-0 top-[54%]" style={{ animationDelay: "1.6s" }}>
              <span className={`${fontInisial} emas-foil text-4xl italic`}>{inisial}</span>
            </span>
          </div>

          <div className="muncul-tunda" style={{ animationDelay: "2.2s" }}>
            {sampul}
          </div>

          <button
            type="button"
            onClick={buka}
            className="muncul-tunda mt-8 border border-[#c9a14a]/70 px-8 py-3 text-[11px] uppercase tracking-[0.4em] text-[#ecd28c] transition hover:bg-[#c9a14a] hover:text-[#0b0908]"
            style={{ animationDelay: "2.8s" }}
          >
            Buka Undangan
          </button>
        </div>
      </div>

      {children}

      {musik && terbuka && <TombolMusik diputar={m.diputar} onClick={m.toggle} />}
    </>
  );
}