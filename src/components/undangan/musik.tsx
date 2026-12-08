"use client";

import { useEffect, useRef, useState } from "react";

export function useMusikLatar() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [diputar, setDiputar] = useState(false);

  // Jeda saat tamu pindah tab/aplikasi, lanjutkan saat kembali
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

  function putar() {
    audioRef.current?.play().catch(() => {});
  }

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }

  return { audioRef, diputar, setDiputar, putar, toggle };
}

export function TombolMusik({ diputar, onClick }: { diputar: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={diputar ? "Jeda musik" : "Putar musik"}
      className={`fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--u-aksen,#d4af61)]/60 bg-[var(--u-latar,#0f0d0a)]/90 text-[var(--u-aksen-terang,#f0d68c)] shadow-lg shadow-black/20 backdrop-blur transition ${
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
  );
}