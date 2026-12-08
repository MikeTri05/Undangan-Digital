"use client";

import { useEffect, useState } from "react";
import { Lentera } from "@/templates/ornamen-chindo";

function hitungSisa(target: number) {
  const d = Math.max(0, target - Date.now());
  return {
    hari: Math.floor(d / 86_400_000),
    jam: Math.floor((d / 3_600_000) % 24),
    menit: Math.floor((d / 60_000) % 60),
    detik: Math.floor((d / 1000) % 60),
  };
}

export default function HitungLentera({ tanggal }: { tanggal: string }) {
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
    <div className="mt-10 flex justify-center gap-3 sm:gap-6">
      {kotak.map((k, i) => (
        <Lentera
          key={k.label}
          className="ayun h-28 w-20 sm:h-36 sm:w-24"
        >
          <p className="text-xl font-bold tabular-nums text-[#f3d27a] sm:text-2xl" style={{ animationDelay: `${i * 0.4}s` }}>
            {k.nilai ?? "--"}
          </p>
          <p className="text-[8px] uppercase tracking-[0.2em] text-[#fbf3e4]/80">{k.label}</p>
        </Lentera>
      ))}
    </div>
  );
}