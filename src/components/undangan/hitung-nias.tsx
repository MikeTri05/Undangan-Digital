"use client";

import { useEffect, useState } from "react";

const TITIK = Array.from({ length: 16 }, (_, i) => {
  const r = i % 2 ? 36 : 48;
  const a = (Math.PI / 8) * i - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

function hitungSisa(target: number) {
  const d = Math.max(0, target - Date.now());
  return {
    hari: Math.floor(d / 86_400_000),
    jam: Math.floor((d / 3_600_000) % 24),
    menit: Math.floor((d / 60_000) % 60),
    detik: Math.floor((d / 1000) % 60),
  };
}

export default function HitungNias({ tanggal }: { tanggal: string }) {
  const target = new Date(tanggal).getTime();
  const [sisa, setSisa] = useState<ReturnType<typeof hitungSisa> | null>(null);

  useEffect(() => {
    const awal = setTimeout(() => setSisa(hitungSisa(target)), 0);
    const interval = setInterval(() => setSisa(hitungSisa(target)), 1000);
    return () => {
      clearTimeout(awal);
      clearInterval(interval);
    };
  }, [target]);

  const kotak = [
    { label: "Hari", nilai: sisa?.hari },
    { label: "Jam", nilai: sisa?.jam },
    { label: "Menit", nilai: sisa?.menit },
    { label: "Detik", nilai: sisa?.detik },
  ];

  return (
    <div className="mt-12 flex justify-center gap-2 sm:gap-6">
      {kotak.map((k) => (
        <div key={k.label} className="relative h-20 w-20 sm:h-24 sm:w-24">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            <polygon points={TITIK} stroke="#c9a14a" strokeWidth="1" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xl font-light tabular-nums text-[#ecd28c] sm:text-2xl">{k.nilai ?? "--"}</p>
            <p className="text-[8px] uppercase tracking-[0.25em] text-[#f3ead8]/60">{k.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}