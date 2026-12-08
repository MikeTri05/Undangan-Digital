"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMusikLatar } from "./musik";

export type SlideStory = {
  id: string;
  konten: ReactNode;
  latar: string; // URL foto (kalau foto = true) atau CSS gradient
  foto?: boolean;
  durasi?: number; // milidetik
  interaktif?: boolean; // tidak berjalan otomatis
};

type Props = {
  slides: SlideStory[];
  judul: string;
  subjudul: string;
  avatar?: string;
  inisial: string;
  musik?: string;
};

export default function StoryPlayer({ slides, judul, subjudul, avatar, inisial, musik }: Props) {
  const [i, setI] = useState(0);
  const [mulai, setMulai] = useState(false);
  const [tahan, setTahan] = useState(false);
  const [tersembunyi, setTersembunyi] = useState(false);
  const m = useMusikLatar();
  const waktuTekan = useRef(0);

  const n = slides.length;
  const s = slides[i];
  const otomatis = mulai && !s.interaktif;
  const jalan = otomatis && !tahan && !tersembunyi;
  const terakhir = i === n - 1;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const cek = () => setTersembunyi(document.hidden);
    document.addEventListener("visibilitychange", cek);
    return () => document.removeEventListener("visibilitychange", cek);
  }, []);

  function ke(j: number) {
    setI(Math.max(0, Math.min(n - 1, j)));
  }

  function mulaiStory() {
    setMulai(true);
    m.putar();
    setI(n > 1 ? 1 : 0);
  }

  function navigasi(arah: -1 | 1) {
    if (!mulai) {
      mulaiStory();
      return;
    }
    ke(i + arah);
  }

  // Panah keyboard (di laptop)
  useEffect(() => {
    function tombol(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") navigasi(1);
      if (e.key === "ArrowLeft") navigasi(-1);
    }
    window.addEventListener("keydown", tombol);
    return () => window.removeEventListener("keydown", tombol);
  });

  function tekan() {
    waktuTekan.current = Date.now();
    setTahan(true);
  }

  function lepas(arah: -1 | 1) {
    const singkat = Date.now() - waktuTekan.current < 250;
    setTahan(false);
    if (singkat) navigasi(arah);
  }

  const gayaLatar = (sl: SlideStory) =>
    sl.foto ? { backgroundImage: `url(${sl.latar})` } : { background: sl.latar };

  const panah =
    "absolute top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-2xl text-white backdrop-blur";

  return (
    <div className="fixed inset-0 bg-black">
      {/* latar blur untuk layar lebar */}
      <div className="absolute inset-0 scale-110 bg-cover bg-center opacity-50 blur-2xl" style={gayaLatar(s)} />

      <div className="relative mx-auto h-full w-full max-w-[440px] overflow-hidden bg-black shadow-2xl">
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

        {/* latar slide */}
        <div key={`latar-${i}`} className="animasi-muncul absolute inset-0">
          <div className={`absolute inset-0 bg-cover bg-center ${s.foto ? "animasi-kenburns" : ""}`} style={gayaLatar(s)} />
          {s.foto && (
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),transparent_30%,transparent_50%,rgba(0,0,0,0.7))]" />
          )}
        </div>
        <div className="absolute inset-x-0 top-0 z-[5] h-28 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),transparent)]" />

        {/* zona ketuk: kiri = kembali, kanan = lanjut, tahan = jeda */}
        <div className="absolute inset-0 z-10 flex select-none">
          <div
            className="h-full w-[30%]"
            onPointerDown={tekan}
            onPointerUp={() => lepas(-1)}
            onPointerLeave={() => setTahan(false)}
          />
          <div
            className="h-full flex-1"
            onPointerDown={tekan}
            onPointerUp={() => lepas(1)}
            onPointerLeave={() => setTahan(false)}
          />
        </div>

        {/* isi slide */}
        <div
          key={`konten-${i}`}
          className="animasi-muncul pointer-events-none absolute inset-0 z-20 flex flex-col px-6 pb-12 pt-20"
        >
          {s.konten}
        </div>

        {/* bar progres */}
        <div className="absolute inset-x-2 top-1 z-30 flex gap-1">
          {slides.map((sl, j) => {
            const aktif = j === i;
            return (
              <button
                key={sl.id}
                type="button"
                aria-label={`Ke bagian ${j + 1}`}
                onClick={() => mulai && ke(j)}
                className="flex-1 py-1.5"
              >
                <span className="block h-[3px] overflow-hidden rounded-full bg-white/35">
                  <span
                    key={aktif ? `bar-${i}` : "bar"}
                    className={`block h-full bg-white ${
                      j < i ? "w-full" : !aktif ? "w-0" : otomatis ? "story-bar" : mulai ? "w-full" : "w-0"
                    }`}
                    style={
                      aktif && otomatis
                        ? {
                            animationDuration: `${sl.durasi ?? 6000}ms`,
                            animationPlayState: jalan ? "running" : "paused",
                          }
                        : undefined
                    }
                    onAnimationEnd={aktif ? () => ke(i + 1) : undefined}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* header ala IG */}
        <div className="absolute inset-x-3 top-6 z-30 flex items-center gap-2.5 text-white">
          <div className="h-9 w-9 shrink-0 rounded-full bg-[linear-gradient(45deg,#f77737,#e1306c,#833ab4)] p-[2px]">
            {avatar ? (
              <div
                className="h-full w-full rounded-full border-2 border-black bg-cover bg-center"
                style={{ backgroundImage: `url(${avatar})` }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-black bg-neutral-800 text-[10px] font-bold">
                {inisial}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1 leading-tight drop-shadow">
            <p className="truncate text-sm font-bold">{judul}</p>
            <p className="truncate text-xs opacity-80">{subjudul}</p>
          </div>
          {musik && mulai && (
            <button
              type="button"
              onClick={m.toggle}
              aria-label={m.diputar ? "Matikan suara" : "Nyalakan suara"}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/25 backdrop-blur"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                {m.diputar ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="m22 9-6 6M16 9l6 6" />}
              </svg>
            </button>
          )}
        </div>

        {/* panah untuk slide interaktif */}
        {mulai && s.interaktif && (
          <>
            {i > 0 && (
              <button type="button" aria-label="Sebelumnya" onClick={() => ke(i - 1)} className={`${panah} left-2`}>
                ‹
              </button>
            )}
            {!terakhir && (
              <button type="button" aria-label="Berikutnya" onClick={() => ke(i + 1)} className={`${panah} right-2`}>
                ›
              </button>
            )}
          </>
        )}

        {terakhir && mulai && (
          <button
            type="button"
            onClick={() => ke(1)}
            className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1d1d1f] shadow-lg"
          >
            ↺ Lihat lagi
          </button>
        )}
      </div>
    </div>
  );
}