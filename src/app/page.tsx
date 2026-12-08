import type { ReactNode } from "react";
import Link from "next/link";
import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";
import { daftarTemplate } from "@/templates";
import Reveal from "@/components/undangan/reveal";
import { Sudut, Pemisah } from "@/templates/ornamen";
import Karusel from "@/components/katalog/karusel";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});
const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });

// =====================================================
// UBAH DI SINI: harga, paket, dan FAQ
// =====================================================
const WA = process.env.NEXT_PUBLIC_WA_ADMIN ?? "";

const paket = [
  {
    nama: "Basic",
    harga: "Rp49.000",
    catatan: "Untuk undangan simpel dan cepat",
    fitur: [
      "1 template pilihan",
      "Nama tamu di setiap link",
      "RSVP & buku ucapan",
      "Amplop digital",
      "Peta lokasi & simpan ke kalender",
      "Aktif 3 bulan",
    ],
    unggulan: false,
  },
  {
    nama: "Premium",
    harga: "Rp99.000",
    catatan: "Paling lengkap untuk kebanyakan pasangan",
    fitur: [
      "Semua fitur Basic",
      "Galeri foto berjalan",
      "Musik latar pilihan",
      "Kisah cinta & live streaming",
      "Rekap tamu & RSVP (unduh CSV)",
      "Aktif 6 bulan",
    ],
    unggulan: true,
  },
  {
    nama: "Eksklusif",
    harga: "Rp149.000",
    catatan: "Untuk acara besar dengan banyak tamu",
    fitur: [
      "Semua fitur Premium",
      "QR check-in untuk setiap tamu",
      "Halaman pemindai untuk penerima tamu",
      "Rekap kehadiran secara langsung",
      "Revisi prioritas",
      "Aktif 12 bulan",
    ],
    unggulan: false,
  },
];

const faq = [
  {
    t: "Berapa lama proses pembuatannya?",
    j: "Biasanya 1–2 hari setelah data acara dan foto lengkap kami terima.",
  },
  {
    t: "Apakah bisa revisi setelah undangan jadi?",
    j: "Bisa. Perubahan data seperti jam, lokasi, foto, atau nomor rekening dapat dilakukan selama masa aktif undangan.",
  },
  {
    t: "Bagaimana cara mengirim undangan ke tamu?",
    j: "Kirimkan daftar nama tamu, lalu kami buatkan link personal untuk setiap tamu. Tinggal dibagikan lewat WhatsApp.",
  },
  {
    t: "Apakah musiknya bisa request?",
    j: "Bisa. Kirimkan file lagu yang ingin digunakan, dan kami pasang di undanganmu.",
  },
  {
    t: "Bagaimana cara pembayarannya?",
    j: "Melalui transfer bank atau e-wallet. Detail pembayaran kami kirimkan lewat WhatsApp.",
  },
];
// =====================================================

const EMAS = "text-[#d4af61]";
const tombolEmas =
  "inline-block rounded-full bg-[linear-gradient(90deg,#b8892d,#f5dc96,#b8892d)] bg-[length:200%_100%] px-7 py-3 text-xs font-medium uppercase tracking-[0.25em] text-[#0f0d0a] transition-[background-position] duration-700 hover:bg-right";
const tombolGaris =
  "inline-block rounded-full border border-[#d4af61]/50 px-7 py-3 text-xs uppercase tracking-[0.25em] text-[#f0d68c] transition hover:bg-[#d4af61] hover:text-[#0f0d0a]";

function linkWa(pesan: string) {
  return `https://wa.me/${WA}?text=${encodeURIComponent(pesan)}`;
}

const ikon = (d: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
);

const fitur = [
  {
    judul: "Nama tamu di setiap link",
    isi: "Setiap tamu disapa dengan namanya sendiri di sampul undangan.",
    ikon: ikon(
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  },
  {
    judul: "RSVP & buku ucapan",
    isi: "Konfirmasi kehadiran dan doa tamu tercatat otomatis.",
    ikon: ikon(
      <>
        <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.5" />
        <path d="m9 11 3 3L22 4" />
      </>
    ),
  },
  {
    judul: "Amplop digital & kado",
    isi: "Nomor rekening dan alamat kado, tinggal ketuk untuk menyalin.",
    ikon: ikon(
      <>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
        <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
      </>
    ),
  },
  {
    judul: "Musik latar",
    isi: "Lagu pilihan mulai berputar saat undangan dibuka.",
    ikon: ikon(
      <>
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </>
    ),
  },
  {
    judul: "Galeri & kisah cinta",
    isi: "Galeri foto berjalan dan timeline perjalanan kalian berdua.",
    ikon: ikon(
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
      </>
    ),
  },
  {
    judul: "Peta & kalender",
    isi: "Tombol menuju Google Maps dan simpan tanggal ke kalender.",
    ikon: ikon(
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    judul: "Live streaming",
    isi: "Keluarga yang jauh tetap bisa menyaksikan hari bahagiamu.",
    ikon: ikon(
      <>
        <path d="m22 8-6 4 6 4V8Z" />
        <rect x="2" y="6" width="14" height="12" rx="2" />
      </>
    ),
  },
  {
    judul: "QR check-in",
    isi: "Kartu masuk ber-QR dan pemindai untuk penerima tamu.",
    ikon: ikon(
      <>
        <rect width="5" height="5" x="3" y="3" rx="1" />
        <rect width="5" height="5" x="16" y="3" rx="1" />
        <rect width="5" height="5" x="3" y="16" rx="1" />
        <path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1" />
      </>
    ),
  },
];

const caraPesan = [
  { judul: "Pilih template", isi: "Lihat demo dan pilih template yang paling sesuai dengan selera kalian." },
  { judul: "Kirim data", isi: "Kirim data acara, foto, dan daftar tamu lewat WhatsApp." },
  { judul: "Bagikan undangan", isi: "Terima link undangan dan link personal tiap tamu, siap dibagikan." },
];

function Judul({ kecil, besar }: { kecil: string; besar: string }) {
  return (
    <div className="text-center">
      <p className={`text-[11px] uppercase tracking-[0.4em] ${EMAS}`}>{kecil}</p>
      <h2 className={`${serif.className} emas-teks mt-3 px-2 text-4xl font-medium leading-tight sm:text-5xl`}>
        {besar}
      </h2>
      <Pemisah className="mt-5" />
    </div>
  );
}

function PreviewHp({ slug }: { slug: string }) {
  return (
    <div className="relative mx-auto w-[250px] rounded-[2.4rem] border border-[#d4af61]/40 bg-[#0f0d0a] p-2 shadow-2xl shadow-black/60">
      <div className="absolute left-1/2 top-3.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-[#d4af61]/30" />
      <div className="relative h-[480px] overflow-hidden rounded-[2rem]">
        <iframe
          src={`/u/${slug}?to=Tamu%20Undangan`}
          title="Pratinjau undangan"
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none absolute left-0 top-0 h-[800px] w-[390px] origin-top-left scale-[0.6] border-0"
        />
      </div>
    </div>
  );
}

export default function Home() {
  const demoUtama = daftarTemplate[0]?.demoSlug;

  return (
    <main className={`${sans.className} min-h-screen overflow-x-hidden bg-[#0f0d0a] text-[#efe6d2]`}>
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d4af61]/15 bg-[#0f0d0a]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex flex-col leading-none">
            <span className={`${serif.className} emas-teks text-2xl font-semibold tracking-[0.18em]`}>
              KHAA WORKS
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.45em] text-[#efe6d2]/60">Undangan Digital</span>
          </a>
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.25em] text-[#efe6d2]/70 md:flex">
            <a href="#template" className="hover:text-[#f0d68c]">Template</a>
            <a href="#fitur" className="hover:text-[#f0d68c]">Fitur</a>
            <a href="#harga" className="hover:text-[#f0d68c]">Harga</a>
            <a href="#faq" className="hover:text-[#f0d68c]">FAQ</a>
          </nav>
          <a
            href={linkWa("Halo Khaa Works, saya mau tanya-tanya soal undangan digital.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#d4af61]/50 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#f0d68c] transition hover:bg-[#d4af61] hover:text-[#0f0d0a]"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-24 pt-36 sm:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,97,0.14),transparent_55%)]" />
        <Sudut className="absolute left-4 top-24 hidden h-28 w-28 opacity-60 sm:block" />
        <Sudut className="absolute bottom-6 right-4 hidden h-28 w-28 -scale-100 opacity-60 sm:block" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="text-center lg:text-left">
            <p className={`text-[11px] uppercase tracking-[0.5em] ${EMAS}`}>Undangan Pernikahan Digital</p>
            <h1 className={`${serif.className} mt-5 text-5xl font-light leading-[1.1] sm:text-6xl`}>
              Undangan yang <span className="emas-teks italic">berkesan</span>, sejak ketukan pertama
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-base font-light leading-relaxed text-[#efe6d2]/70 lg:mx-0">
              Elegan, praktis, dan personal. Setiap tamu disapa dengan namanya, lengkap dengan RSVP, amplop
              digital, musik, galeri, hingga QR check-in.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#template" className={tombolEmas}>
                Lihat Template
              </a>
              <a
                href={linkWa("Halo Khaa Works, saya mau konsultasi soal undangan digital.")}
                target="_blank"
                rel="noopener noreferrer"
                className={tombolGaris}
              >
                Konsultasi Gratis
              </a>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.25em] text-[#efe6d2]/50 lg:justify-start">
              <span>✦ Nama tamu personal</span>
              <span>✦ Musik latar</span>
              <span>✦ QR check-in</span>
            </div>
          </Reveal>

          {demoUtama && (
            <Reveal tunda={200}>
              <PreviewHp slug={demoUtama} />
              <p className="mt-4 text-center text-[11px] tracking-[0.2em] text-[#efe6d2]/40">
                Tampilan asli undangan demo
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* Fitur */}
      <section id="fitur" className="scroll-mt-20 bg-[#15120e] px-6 py-24">
        <Reveal>
          <Judul kecil="Semua yang Kamu Butuhkan" besar="Fitur Lengkap" />
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fitur.map((f, i) => (
            <Reveal key={f.judul} tunda={(i % 4) * 100} className="h-full">
              <div className="h-full border border-[#d4af61]/20 bg-white/[0.02] p-6 transition hover:border-[#d4af61]/50">
                <div className={EMAS}>{f.ikon}</div>
                <h3 className={`${serif.className} mt-4 text-xl`}>{f.judul}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#efe6d2]/60">{f.isi}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Template */}
      <section id="template" className="scroll-mt-20 overflow-hidden py-24">
        <Reveal className="px-6">
          <Judul kecil="Pilih Gaya Kalian" besar="Koleksi Template" />
        </Reveal>
        <div className="mt-14">
          <Karusel label="Koleksi Template">
            {daftarTemplate.map((t) => (
              <div key={t.id} className="text-center">
                <PreviewHp slug={t.demoSlug} />
                <h3 className={`${serif.className} mt-8 text-2xl`}>{t.nama}</h3>
                <p className="mx-auto mt-2 max-w-[280px] text-sm font-light text-[#efe6d2]/60">{t.deskripsi}</p>
                <div className="mt-6 flex justify-center gap-3">
                  <Link href={`/u/${t.demoSlug}?to=Tamu Undangan`} target="_blank" className={tombolGaris}>
                    Demo
                  </Link>
                  <a
                    href={linkWa(`Halo Khaa Works, saya mau pesan undangan digital dengan template "${t.nama}".`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tombolEmas}
                  >
                    Pilih
                  </a>
                </div>
              </div>
            ))}
          </Karusel>
        </div>
      </section>

      {/* Cara pesan */}
      <section className="bg-[#15120e] px-6 py-24">
        <Reveal>
          <Judul kecil="Mudah & Cepat" besar="Cara Pesan" />
        </Reveal>
        <div className="relative mx-auto mt-16 grid max-w-5xl gap-12 sm:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-[linear-gradient(90deg,transparent,#d4af61,transparent)] sm:block" />
          {caraPesan.map((c, i) => (
            <Reveal key={c.judul} tunda={i * 150} className="relative text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af61]/60 bg-[#15120e]">
                <span className={`${serif.className} emas-teks text-2xl`}>{i + 1}</span>
              </div>
              <h3 className={`${serif.className} mt-6 text-2xl`}>{c.judul}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm font-light leading-relaxed text-[#efe6d2]/60">{c.isi}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Harga */}
      <section id="harga" className="scroll-mt-20 px-6 py-24">
        <Reveal>
          <Judul kecil="Investasi Hari Bahagia" besar="Pilihan Paket" />
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
          {paket.map((p, i) => (
            <Reveal key={p.nama} tunda={i * 150} className="h-full">
              <div
                className={`relative flex h-full flex-col p-8 ${
                  p.unggulan
                    ? "border border-[#d4af61] bg-[linear-gradient(160deg,#211c14,#0f0d0a)] shadow-2xl shadow-[#d4af61]/10"
                    : "border border-[#d4af61]/25"
                }`}
              >
                {p.unggulan && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#d4af61] px-4 py-1 text-[10px] uppercase tracking-[0.3em] text-[#0f0d0a]">
                    Rekomendasi
                  </span>
                )}
                <h3 className={`text-xs uppercase tracking-[0.4em] ${EMAS}`}>{p.nama}</h3>
                <p className={`${serif.className} mt-4 text-5xl font-light`}>{p.harga}</p>
                <p className="mt-2 text-sm font-light text-[#efe6d2]/50">{p.catatan}</p>
                <div className="my-6 h-px bg-[#d4af61]/20" />
                <ul className="grid flex-1 gap-3 text-sm font-light text-[#efe6d2]/80">
                  {p.fitur.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className={EMAS}>✦</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={linkWa(`Halo Khaa Works, saya tertarik dengan paket ${p.nama} (${p.harga}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 text-center ${p.unggulan ? tombolEmas : tombolGaris}`}
                >
                  Pilih {p.nama}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-[#15120e] px-6 py-24">
        <Reveal>
          <Judul kecil="Ada Pertanyaan?" besar="Tanya Jawab" />
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-2xl gap-3">
          {faq.map((f) => (
            <details key={f.t} className="group border border-[#d4af61]/20 px-6 py-4 open:border-[#d4af61]/50">
              <summary className={`${serif.className} flex cursor-pointer list-none items-center justify-between text-lg`}>
                {f.t}
                <span className={`${EMAS} ml-4 text-2xl transition group-open:rotate-45`}>+</span>
              </summary>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#efe6d2]/65">{f.j}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Ajakan akhir */}
      <section className="relative overflow-hidden px-6 py-28 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,97,0.12),transparent_60%)]" />
        <Reveal className="relative">
          <p className={`${script.className} emas-teks px-4 py-2 text-5xl leading-normal sm:text-6xl`}>
            Siap berbagi kabar bahagia?
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-[#efe6d2]/65">
            Konsultasikan kebutuhan undanganmu, gratis dan tanpa komitmen.
          </p>
          <a
            href={linkWa("Halo Khaa Works, saya mau pesan undangan digital.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${tombolEmas} mt-10`}
          >
            Pesan via WhatsApp
          </a>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d4af61]/15 px-6 py-10 text-center">
        <p className={`${serif.className} emas-teks text-3xl font-semibold tracking-[0.18em]`}>KHAA WORKS</p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.45em] text-[#efe6d2]/50">Undangan Digital</p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.3em] text-[#efe6d2]/40">
          © 2026 Khaa Works · Medan, Indonesia
        </p>
      </footer>
    </main>
  );
}