import type { ReactNode } from "react";

const MERAH = "#b0151c";
const EMAS = "#d9a441";

export function Lentera({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 60 84" className="h-full w-full" aria-hidden="true">
        <line x1="30" y1="0" x2="30" y2="10" stroke={EMAS} strokeWidth="1.5" />
        <rect x="20" y="9" width="20" height="6" rx="1.5" fill={EMAS} />
        <ellipse cx="30" cy="40" rx="27" ry="26" fill={MERAH} />
        <ellipse cx="23" cy="33" rx="11" ry="14" fill="#e0453c" opacity="0.45" />
        <ellipse cx="30" cy="40" rx="14" ry="26" fill="none" stroke={EMAS} strokeWidth="0.8" opacity="0.7" />
        <ellipse cx="30" cy="40" rx="5" ry="26" fill="none" stroke={EMAS} strokeWidth="0.8" opacity="0.7" />
        <rect x="20" y="65" width="20" height="6" rx="1.5" fill={EMAS} />
        <path d="M26 71 V84 M30 71 V84 M34 71 V84" stroke={EMAS} strokeWidth="1.2" />
      </svg>
      {children && (
        <div className="absolute inset-x-0 bottom-[22%] top-[20%] flex flex-col items-center justify-center">{children}</div>
      )}
    </div>
  );
}

export function SegelXi({ font, className = "", emas = false }: { font: string; className?: string; emas?: boolean }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full shadow-lg ${
        emas ? "bg-[#d9a441] text-[#8f1016]" : "bg-[#b0151c] text-[#f3d27a]"
      } ${className}`}
    >
      <span className={`${font} leading-none`}>囍</span>
    </div>
  );
}

export function Awan({ className = "", warna = EMAS }: { className?: string; warna?: string }) {
  return (
    <svg
      viewBox="0 0 80 36"
      className={className}
      fill="none"
      stroke={warna}
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 30 H70 C76 30 78 22 72 19 C74 11 64 7 58 12 C56 4 42 2 38 11 C34 5 22 7 22 16 C14 13 6 19 10 25 C6 25 4 30 6 30 Z" />
      <path d="M38 11 C40 16 46 17 48 13" />
      <path d="M22 16 C24 21 30 21 31 17" />
      <path d="M58 12 C58 17 63 19 66 16" />
    </svg>
  );
}

export function PemisahAwan({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-[linear-gradient(90deg,transparent,#d9a441)] sm:w-20" />
      <Awan className="h-5 w-11" />
      <span className="h-px w-14 bg-[linear-gradient(90deg,#d9a441,transparent)] sm:w-20" />
    </div>
  );
}

const SHIO = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];

const bulat = (n: number) => Math.round(n * 100) / 100;

export function RodaShio({
  font,
  className = "",
  sorot = [],
}: {
  font: string;
  className?: string;
  sorot?: string[];
}) {
  return (
    <svg viewBox="0 0 200 200" className={`${font} ${className}`} fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="100" cy="100" r="97" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="92" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="72" strokeWidth="1" />
      <circle cx="100" cy="100" r="50" strokeWidth="0.8" strokeDasharray="3 4" />
      {SHIO.map((s, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const g = a + Math.PI / 12;
        const x = bulat(100 + 82 * Math.cos(a));
        const y = bulat(100 + 82 * Math.sin(a));
        const nyala = sorot.includes(s);
        return (
          <g key={s}>
            <line
              x1={bulat(100 + 72 * Math.cos(g))}
              y1={bulat(100 + 72 * Math.sin(g))}
              x2={bulat(100 + 92 * Math.cos(g))}
              y2={bulat(100 + 92 * Math.sin(g))}
              strokeWidth="0.8"
            />
            {nyala && <circle cx={x} cy={y} r="11" fill="#d9a441" stroke="#f3d27a" strokeWidth="1.5" />}
            <text
              x={x}
              y={y}
              fill={nyala ? "#8f1016" : "currentColor"}
              stroke="none"
              fontSize="15"
              fontWeight={nyala ? 700 : undefined}
              textAnchor="middle"
              dominantBaseline="central"
              transform={`rotate(${i * 30} ${x} ${y})`}
            >
              {s}
            </text>
          </g>
        );
      })}
      <text x="100" y="100" fill="currentColor" stroke="none" fontSize="46" textAnchor="middle" dominantBaseline="central">
        囍
      </text>
    </svg>
  );
}

export function SudutHuiwen({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 56 V4 H56" />
      <path d="M14 56 V14 H46 V34 H26 V26 H36" />
    </svg>
  );
}

function Bunga({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((d) => {
        const a = ((d - 90) * Math.PI) / 180;
        return <circle key={d} cx={bulat(x + r * Math.cos(a))} cy={bulat(y + r * Math.sin(a))} r={r * 0.8} fill="#c8282e" />;
      })}
      <circle cx={x} cy={y} r={r * 0.5} fill="#f3d27a" />
    </g>
  );
}

export function RantingMei({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 130" className={className} fill="none" aria-hidden="true">
      <path d="M0 12 C45 18 75 30 110 52 C140 70 175 80 220 118" stroke="#5a2a1a" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 33 C88 18 100 10 118 8" stroke="#5a2a1a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M150 74 C158 92 156 104 150 120" stroke="#5a2a1a" strokeWidth="2.5" strokeLinecap="round" />
      <Bunga x={40} y={18} r={6} />
      <Bunga x={118} y={8} r={7} />
      <Bunga x={110} y={52} r={8} />
      <Bunga x={190} y={96} r={7} />
      <Bunga x={150} y={118} r={6} />
      <circle cx="62" cy="24" r="3" fill="#c8282e" />
      <circle cx="170" cy="84" r="3" fill="#c8282e" />
      <circle cx="96" cy="18" r="2.5" fill="#c8282e" />
    </svg>
  );
}