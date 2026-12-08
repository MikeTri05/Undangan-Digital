"use client";

import { useEffect, useState } from "react";

function hitungSisa(target: number) {
  const d = Math.max(0, target - Date.now());
  return {
    hari: Math.floor(d / 86_400_000),
    jam: Math.floor((d / 3_600_000) % 24),
    menit: Math.floor((d / 60_000) % 60),
    detik: Math.floor((d / 1000) % 60),
  };
}

export default function Countdown({ tanggal }: { tanggal: string }) {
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
    <div className="mt-10 flex justify-center gap-3">
      {kotak.map((k) => (
        <div
          key={k.label}
          className="w-[4.5rem] rounded-[var(--u-radius,0px)] border border-[var(--u-aksen,#d4af61)]/40 bg-[var(--u-kotak,rgba(0,0,0,0.3))] py-3 text-center backdrop-blur-sm"
        >
          <p className="text-3xl font-light tabular-nums text-[var(--u-aksen-terang,#f0d68c)]">{k.nilai ?? "--"}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[var(--u-teks,#efe6d2)]/60">{k.label}</p>
        </div>
      ))}
    </div>
  );
}