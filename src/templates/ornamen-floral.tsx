const DAUN = "M0 0 C4 -5 11 -5 14 0 C11 5 4 5 0 0Z";

type DaunProps = { x: number; y: number; r: number; s?: number; o?: number };

function Daun({ x, y, r, s = 1, o = 0.85 }: DaunProps) {
  return (
    <path
      d={DAUN}
      transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
      fill="#7d8f69"
      fillOpacity={o}
    />
  );
}

function Bunga({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="0" cy="-9" rx="7" ry="10" transform={`rotate(${r})`} fill="#ecccc4" />
      ))}
      {[36, 108, 180, 252, 324].map((r) => (
        <ellipse key={r} cx="0" cy="-6" rx="5" ry="7" transform={`rotate(${r})`} fill="#d9a89e" />
      ))}
      <circle r="4" fill="#b8847a" />
    </g>
  );
}

export function BungaSudut({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <path d="M10 10 Q60 30 70 90" stroke="#7d8f69" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
      <path d="M10 10 Q40 60 100 70" stroke="#7d8f69" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />
      <Daun x={30} y={30} r={60} s={1.6} />
      <Daun x={45} y={55} r={100} s={1.4} />
      <Daun x={55} y={30} r={20} s={1.4} />
      <Daun x={60} y={75} r={80} s={1.2} o={0.55} />
      <Daun x={78} y={58} r={10} s={1.2} o={0.55} />
      <Daun x={20} y={60} r={110} s={1.1} o={0.5} />
      <Bunga x={28} y={28} s={1.3} />
      <Bunga x={70} y={88} s={0.8} />
      <Bunga x={98} y={70} s={0.7} />
    </svg>
  );
}

export function PemisahDaun({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 24" className={`mx-auto h-6 w-40 ${className}`} aria-hidden="true">
      <path d="M10 12 H150" stroke="#7d8f69" strokeOpacity="0.45" strokeWidth="0.8" />
      <Daun x={66} y={12} r={-155} s={1.1} />
      <Daun x={94} y={12} r={-25} s={1.1} />
      <Daun x={70} y={12} r={155} s={0.9} o={0.55} />
      <Daun x={90} y={12} r={25} s={0.9} o={0.55} />
      <Bunga x={80} y={12} s={0.55} />
    </svg>
  );
}