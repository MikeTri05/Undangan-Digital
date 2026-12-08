import type { ReactNode } from "react";

const EMAS = "#c9a14a";
const EMAS_TERANG = "#ecd28c";

// Label motif + makna (gaya label museum)
export function LabelMotif({ nama, arti, className = "" }: { nama: string; arti: string; className?: string }) {
  return (
    <p className={`text-[10px] uppercase tracking-[0.35em] text-[#c9a14a]/80 ${className}`}>
      <span className="italic normal-case tracking-[0.1em] text-[#ecd28c]">{nama}</span> · {arti}
    </p>
  );
}

// Crest: mahkota Ni'ohulayo di dalam lingkaran
export function Crest({ className = "", animasi = false }: { className?: string; animasi?: boolean }) {
  const g = animasi ? "garis-gambar" : "";
  const tunda = (detik: number) => (animasi ? { animationDelay: `${detik}s` } : undefined);
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke={EMAS} aria-hidden="true">
      <circle cx="100" cy="100" r="95" strokeWidth="0.8" pathLength={1} className={g} />
      <circle cx="100" cy="100" r="88" strokeWidth="0.6" strokeDasharray="1 4" opacity="0.6" />
      <path
        d="M58 92 L62 66 L72 82 L80 54 L90 80 L100 36 L110 80 L120 54 L128 82 L138 66 L142 92 Z"
        strokeWidth="1.4"
        strokeLinejoin="round"
        pathLength={1}
        className={g}
        style={tunda(0.4)}
      />
      <path d="M54 100 H146 M60 107 H140" strokeWidth="1" pathLength={1} className={g} style={tunda(1)} />
      <path d="M60 162 C75 152 85 172 100 162 S125 152 140 162" strokeWidth="1" pathLength={1} className={g} style={tunda(1.4)} />
      <g fill={EMAS_TERANG} stroke="none" className={animasi ? "muncul-tunda" : ""} style={tunda(1.8)}>
        <path d="M100 26 l4 6 l-4 6 l-4 -6 Z" />
        <path d="M80 44 l3 5 l-3 5 l-3 -5 Z" />
        <path d="M120 44 l3 5 l-3 5 l-3 -5 Z" />
        <circle cx="100" cy="64" r="2.2" />
      </g>
    </svg>
  );
}

// Ni'ohulayo: deretan mata tombak
export function MotifHulayo({ className = "", jumlah = 9 }: { className?: string; jumlah?: number }) {
  const lebar = jumlah * 12;
  return (
    <svg viewBox={`0 0 ${lebar} 24`} className={className} fill="none" aria-hidden="true">
      <path d={`M0 22 H${lebar}`} stroke={EMAS} strokeWidth="0.6" opacity="0.6" />
      {Array.from({ length: jumlah }).map((_, i) => {
        const x = i * 12;
        const tengah = i === Math.floor(jumlah / 2);
        return (
          <g key={i}>
            <path d={`M${x + 1} 22 L${x + 6} ${tengah ? 4 : 10} L${x + 11} 22`} stroke={EMAS} strokeWidth="0.9" />
            {tengah && <path d={`M${x + 6} 0 l2.5 3 l-2.5 3 l-2.5 -3 Z`} fill={EMAS_TERANG} />}
          </g>
        );
      })}
    </svg>
  );
}

// Ni'ondröfi: bintang
export function Bintang({ className = "" }: { className?: string }) {
  const titik = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 ? 34 : 48;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <polygon points={titik} stroke={EMAS} strokeWidth="1" />
      <circle cx="50" cy="50" r="28" stroke={EMAS} strokeWidth="0.6" opacity="0.6" />
    </svg>
  );
}

// Ni'osalafiga: sulur yang saling mengait
export function Salafiga({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 40" className={className} fill="none" aria-hidden="true">
      <path d="M0 20 C20 0 40 0 60 20 S100 40 120 20 S160 0 180 20 S220 40 240 20" stroke={EMAS} strokeWidth="1" />
      <path d="M0 20 C20 40 40 40 60 20 S100 0 120 20 S160 40 180 20 S220 0 240 20" stroke={EMAS} strokeWidth="1" opacity="0.6" />
      {[60, 120, 180].map((x) => (
        <path key={x} d={`M${x} 14 l4 6 l-4 6 l-4 -6 Z`} fill={EMAS_TERANG} />
      ))}
    </svg>
  );
}

// Ni'okindrö: kisi berlian
export function PolaKindro({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M14 0 L28 14 L14 28 L0 14 Z" fill="none" stroke={EMAS} strokeWidth="0.6" />
          <circle cx="14" cy="14" r="1" fill={EMAS} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// Ni'otawöla: bingkai bersudut bertingkat
function SudutTawola({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M1 19 V7 H7 V1 H19" fill="none" stroke={EMAS_TERANG} strokeWidth="1.5" />
      <rect x="3" y="3" width="2" height="2" fill={EMAS_TERANG} />
    </svg>
  );
}

export function BingkaiTawola({ children, className = "" }: { children: ReactNode; className?: string }) {
  const s = "absolute h-5 w-5";
  return (
    <div className={`relative border border-[#c9a14a]/40 ${className}`}>
      <SudutTawola className={`${s} -left-px -top-px`} />
      <SudutTawola className={`${s} -right-px -top-px -scale-x-100`} />
      <SudutTawola className={`${s} -bottom-px -left-px -scale-y-100`} />
      <SudutTawola className={`${s} -bottom-px -right-px -scale-100`} />
      {children}
    </div>
  );
}