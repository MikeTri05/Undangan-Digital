"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { sampul: ReactNode; musik?: string; children: ReactNode };

export default function Gerbang({ sampul, musik, children }: Props) {
  const [terbuka, setTerbuka] = useState(false);
  const [diputar, setDiputar] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.body.style.overflow = terbuka ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [terbuka]);

  useEffect(() => {
    let dijedaOtomatis = false;
    function saatBerubah() {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden && !a.paused) {
        a.pause();
        dijedaOtomatis = true;
      } else if (!document.hidden && dijedaOtomatis) {
        a.play().catch(() => {});
        dijedaOtomatis = false;
      }
    }
    document.addEventListener("visibilitychange", saatBerubah);
    return () => document.removeEventListener("visibilitychange", saatBerubah);
  }, []);

  function buka() {
    window.scrollTo({ top: 0 });
    setTerbuka(true);
    audioRef.current?.play().catch(() => {});
  }

  function toggleMusik() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }

  return (
    <>
      {musik && (
        <audio
          ref={audioRef}
          src={musik}
          loop
          preload="auto"
          onPlay={() => setDiputar(true)}
          onPause={() => setDiputar(false)}
        />
      )}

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
          className="absolute bottom-[10%] left-1/2 -translate-x-1/2 rounded-full border border-[var(--u-aksen,#d4af61)]/60 bg-[var(--u-latar,#0f0d0a)]/60 px-8 py-3 text-xs uppercase tracking-[0.3em] text-[var(--u-aksen-terang,#f0d68c)] backdrop-blur transition hover:bg-[var(--u-aksen,#d4af61)] hover:text-[var(--u-tombol-teks,#0f0d0a)]"
        >
          Buka Undangan
        </button>
      </div>

      {children}

      {musik && terbuka && (
        <button
          type="button"
          onClick={toggleMusik}
          aria-label={diputar ? "Jeda musik" : "Putar musik"}
          className={`fixed bottom-24 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--u-aksen,#d4af61)]/60 bg-[var(--u-latar,#0f0d0a)]/85 text-[var(--u-aksen-terang,#f0d68c)] shadow-lg shadow-black/20 backdrop-blur transition ${
            diputar ? "" : "opacity-60"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-5 w-5 ${diputar ? "animate-spin [animation-duration:4s]" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
            {!diputar && <path d="M3 3l18 18" />}
          </svg>
        </button>
      )}
    </>
  );
}