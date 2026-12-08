"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useMusikLatar, TombolMusik } from "./musik";

type Props = {
  pria: string;
  wanita: string;
  tamu?: string;
  musik?: string;
  fontScript: string;
  fontTangan: string;
  children: ReactNode;
};

type Tahap = "tutup" | "membuka" | "terbuka";

export default function AmplopPembuka({ pria, wanita, tamu, musik, fontScript, fontTangan, children }: Props) {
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
    }, 2300);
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
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f6efe3] bg-[radial-gradient(#e2d6c3_1px,transparent_1px)] px-6 text-center [background-size:18px_18px] transition-opacity duration-700 ${
          terbuka ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <p className={`${fontTangan} text-2xl text-[#7d8f69]`}>Kepada Yth.</p>
        <p className={`${fontTangan} text-4xl text-[#4a4036]`}>{tamu ?? "Tamu Undangan"}</p>

        <div className="relative mt-28 h-[200px] w-[300px] [perspective:1000px] sm:h-[240px] sm:w-[360px]">
          {/* bagian belakang amplop */}
          <div className="absolute inset-0 rounded-md bg-[#e6d5bd] shadow-2xl shadow-[#4a4036]/30" />

          {/* surat */}
          <div
            className={`absolute inset-x-4 bottom-3 top-3 z-10 flex flex-col items-center justify-center rounded-sm bg-[#fffdf8] px-4 text-center shadow transition-transform delay-500 duration-1000 ease-out ${
              tertutup ? "" : "-translate-y-[58%]"
            }`}
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#7d8f69]">The Wedding of</p>
            <p className={`${fontScript} mt-1 text-3xl text-[#c99a92] sm:text-4xl`}>
              {pria} &amp; {wanita}
            </p>
          </div>

          {/* kantong depan amplop */}
          <svg
            viewBox="0 0 360 240"
            preserveAspectRatio="none"
            className="absolute inset-0 z-20 h-full w-full"
            aria-hidden="true"
          >
            <path d="M0 0 L180 140 L360 0 V240 H0 Z" fill="#efe1cc" />
            <path d="M0 240 L165 125 M360 240 L195 125" stroke="#d8c4a6" strokeWidth="1" />
          </svg>

          {/* tutup amplop */}
          <div
            className={`absolute inset-x-0 top-0 h-[62%] origin-top transition-transform duration-700 ${
              tertutup ? "z-30" : "z-[5] [transform:rotateX(180deg)]"
            }`}
          >
            <svg viewBox="0 0 360 150" preserveAspectRatio="none" className="h-full w-full drop-shadow" aria-hidden="true">
              <path d="M0 0 H360 L180 150 Z" fill="#e2cfb3" />
            </svg>
          </div>

          {/* segel lilin */}
          <button
            type="button"
            onClick={buka}
            aria-label="Buka undangan"
            className={`absolute left-1/2 top-[62%] z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_35%,#d47a70,#9e3f37)] shadow-lg transition duration-500 hover:scale-110 ${
              tertutup ? "" : "scale-0 opacity-0"
            }`}
          >
            <span className="absolute inset-1.5 rounded-full border border-[#fbe9e4]/40" />
            <span className={`${fontScript} text-xl text-[#fbe9e4]`}>
              {pria.charAt(0)}
              {wanita.charAt(0)}
            </span>
          </button>
        </div>

        <p
          className={`mt-12 text-xs uppercase tracking-[0.3em] text-[#4a4036]/60 transition ${
            tertutup ? "animate-pulse" : "opacity-0"
          }`}
        >
          Ketuk segel untuk membuka
        </p>
      </div>

      {children}

      {musik && terbuka && <TombolMusik diputar={m.diputar} onClick={m.toggle} />}
    </>
  );
}