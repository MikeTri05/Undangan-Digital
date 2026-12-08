"use client";

import { useEffect, useState, type ReactNode } from "react";

export type NavItem = {
  id: string;
  label: string;
  ikon: "mempelai" | "acara" | "galeri" | "rsvp" | "qr" | "amplop" | "ucapan";
};

const IKON: Record<NavItem["ikon"], ReactNode> = {
  mempelai: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  acara: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  galeri: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
    </>
  ),
  rsvp: (
    <>
      <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.5" />
      <path d="m9 11 3 3L22 4" />
    </>
  ),
  amplop: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </>
  ),
    qr: (
    <>
      <rect width="5" height="5" x="3" y="3" rx="1" />
      <rect width="5" height="5" x="16" y="3" rx="1" />
      <rect width="5" height="5" x="3" y="16" rx="1" />
      <path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" />
    </>
  ),
  ucapan: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
};

export default function NavCepat({ items }: { items: NavItem[] }) {
  const [aktif, setAktif] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAktif(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  function lompat(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav aria-label="Navigasi cepat" className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3">
      <div className="flex max-w-full gap-0.5 overflow-x-auto rounded-2xl border border-[var(--u-aksen,#d4af61)]/40 bg-[var(--u-latar,#0f0d0a)]/85 p-1.5 shadow-lg shadow-black/20 backdrop-blur">
        {items.map((it) => {
          const nyala = aktif === it.id;
          return (
            <button
              key={it.id}
              type="button"
              onClick={() => lompat(it.id)}
              className={`flex shrink-0 flex-col items-center gap-0.5 rounded-xl px-2.5 py-1.5 text-[10px] tracking-wide transition ${
                nyala
                  ? "bg-[var(--u-aksen,#d4af61)] text-[var(--u-tombol-teks,#0f0d0a)]"
                  : "text-[var(--u-teks,#efe6d2)]/70 hover:text-[var(--u-aksen-terang,#f0d68c)]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {IKON[it.ikon]}
              </svg>
              <span>{it.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}