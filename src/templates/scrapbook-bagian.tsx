import { tangan } from "./font-surat";

const TZ = "Asia/Jakarta";

export function bagianTanggal(iso: string) {
  const d = new Date(iso);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("id-ID", { ...o, timeZone: TZ }).format(d);
  return {
    tgl: f({ day: "numeric" }),
    bulan: f({ month: "short" }),
    hari: f({ weekday: "long" }),
    tahun: f({ year: "numeric" }),
  };
}

export function JudulTangan({ kecil, teks }: { kecil?: string; teks: string }) {
  return (
    <div className="text-center">
      {kecil && <p className="text-[11px] uppercase tracking-[0.35em] text-[#7d8f69]">{kecil}</p>}
      <h2 className={`${tangan.className} mt-1 text-5xl text-[#4a4036] sm:text-6xl`}>{teks}</h2>
      <svg viewBox="0 0 120 12" className="mx-auto mt-1 h-3 w-28" aria-hidden="true">
        <path
          d="M2 8 C20 2 30 12 48 6 S80 2 96 7 S112 9 118 4"
          fill="none"
          stroke="#c99a92"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function Selotip({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`absolute h-6 w-20 bg-[#e8d5cf]/85 shadow-sm ${className}`} />;
}

type PolaroidProps = { src: string; caption?: string; miring?: number; className?: string };

export function Polaroid({ src, caption, miring = 0, className = "" }: PolaroidProps) {
  return (
    <figure
      className={`relative bg-white p-3 pb-12 shadow-[0_12px_28px_-12px_rgba(74,64,54,0.5)] ${className}`}
      style={{ rotate: `${miring}deg` }}
    >
      <Selotip className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
      {caption && (
        <figcaption className={`${tangan.className} absolute inset-x-3 bottom-2 text-center text-2xl text-[#4a4036]`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const NAMA_HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export function KalenderBulan({ tanggal }: { tanggal: string }) {
  const iso = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(tanggal));
  const [y, m, d] = iso.split("-").map(Number);

  const namaBulan = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, 1))
  );
  const mulai = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const jumlah = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const sel: (number | null)[] = [
    ...Array.from({ length: mulai }, () => null),
    ...Array.from({ length: jumlah }, (_, i) => i + 1),
  ];

  return (
    <div className="relative mx-auto w-full max-w-xs -rotate-[1.5deg] bg-white p-5 pt-9 shadow-[0_10px_30px_-12px_rgba(74,64,54,0.45)]">
      <div className="absolute inset-x-6 top-3 flex justify-between" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className="h-3 w-3 rounded-full bg-[#f6efe3] shadow-inner" />
        ))}
      </div>
      <p className={`${tangan.className} text-center text-3xl capitalize text-[#7d8f69]`}>{namaBulan}</p>
      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center text-xs">
        {NAMA_HARI.map((h) => (
          <span key={h} className="pb-1 font-semibold text-[#4a4036]/50">
            {h}
          </span>
        ))}
        {sel.map((n, i) => (
          <span
            key={i}
            className={`relative flex h-8 items-center justify-center ${
              n === d ? "font-semibold text-[#9e3f37]" : "text-[#4a4036]/80"
            }`}
          >
            {n}
            {n === d && (
              <svg viewBox="0 0 40 40" className="absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)]" aria-hidden="true">
                <path
                  d="M20 5 C32 3 38 14 35 24 C31 35 14 37 7 28 C1 19 8 6 22 6"
                  fill="none"
                  stroke="#c0574d"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}