export function Sudut({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="#d4af61" className={className} aria-hidden="true">
      <path d="M2 98V22Q2 2 22 2H98" strokeWidth="1" strokeOpacity="0.8" />
      <path d="M10 98V30Q10 10 30 10H98" strokeWidth="0.6" strokeOpacity="0.45" />
      <path d="M24 18L30 24L24 30L18 24Z" fill="#d4af61" fillOpacity="0.85" stroke="none" />
      <circle cx="42" cy="24" r="1.4" fill="#d4af61" stroke="none" />
      <circle cx="24" cy="42" r="1.4" fill="#d4af61" stroke="none" />
    </svg>
  );
}

export function Pemisah({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="emas-garis w-16 sm:w-24" />
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
        <path d="M6 0L12 6L6 12L0 6Z" fill="#d4af61" />
      </svg>
      <span className="emas-garis w-16 sm:w-24" />
    </div>
  );
}