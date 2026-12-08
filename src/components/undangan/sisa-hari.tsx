"use client";

import { useEffect, useState } from "react";

export default function SisaHari({ tanggal, className = "" }: { tanggal: string; className?: string }) {
  const [hari, setHari] = useState<number | null>(null);

  useEffect(() => {
    const t = setTimeout(
      () => setHari(Math.ceil((new Date(tanggal).getTime() - Date.now()) / 86_400_000)),
      0
    );
    return () => clearTimeout(t);
  }, [tanggal]);

  if (hari === null) return <p className={className}>&nbsp;</p>;
  return (
    <p className={className}>
      {hari > 0 ? `${hari} hari lagi ♡` : hari === 0 ? "Hari ini! ♡" : "Terima kasih telah merayakan bersama kami"}
    </p>
  );
}