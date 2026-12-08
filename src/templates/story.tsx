import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Dancing_Script } from "next/font/google";
import type { TemplateProps } from "./types";
import { formatTanggal, formatJam } from "@/lib/format";
import { linkKalender } from "@/lib/kalender";
import CopyButton from "@/components/undangan/copy-button";
import StoryPlayer, { type SlideStory } from "@/components/undangan/story-player";
import { StikerHitungMundur, StikerRsvp, StikerUcapan } from "@/components/undangan/stiker-story";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "800"] });
const script = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"] });

const GRADASI = [
  "linear-gradient(160deg,#ff9a8b,#ff6a88 55%,#ff99ac)",
  "linear-gradient(160deg,#a18cd1,#fbc2eb)",
  "linear-gradient(160deg,#4facfe,#00f2fe)",
  "linear-gradient(160deg,#fa709a,#fee140)",
  "linear-gradient(160deg,#667eea,#764ba2)",
  "linear-gradient(160deg,#43e97b,#38f9d7)",
];

const AKTIF = "pointer-events-auto";
const tengah = "flex h-full flex-col items-center justify-center text-center text-white";
const judulBesar = "text-3xl font-extrabold leading-tight drop-shadow-md";
const kartuPutih = `${AKTIF} w-full max-w-[320px] rounded-3xl bg-white p-5 text-left text-[#1d1d1f] shadow-xl`;
const gulir = `${AKTIF} flex max-h-full w-full flex-col items-center gap-4 overflow-y-auto py-2`;

function Stiker({ children, miring = 0, className = "" }: { children: ReactNode; miring?: number; className?: string }) {
  return (
    <span
      className={`inline-block rounded-xl bg-white px-4 py-2 font-extrabold text-[#1d1d1f] shadow-lg ${className}`}
      style={{ rotate: `${miring}deg` }}
    >
      {children}
    </span>
  );
}

function LinkStiker({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${AKTIF} inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#3897f0] shadow-lg`}
    >
      🔗 {label}
    </a>
  );
}

export default function Story({ slug, content: c, tamu, ucapan, kartu }: TemplateProps) {
  const pertama = c.acara[0];
  const pria = c.mempelai_pria.panggilan;
  const wanita = c.mempelai_wanita.panggilan;
  const judul = `${pria} & ${wanita}`;
  const tanggalPendek = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(pertama.tanggal));

  let urutan = 0;
  const gradasi = () => GRADASI[urutan++ % GRADASI.length];
  const slides: SlideStory[] = [];

  // 1. Sampul
  slides.push({
    id: "sampul",
    latar: c.foto_sampul ?? gradasi(),
    foto: !!c.foto_sampul,
    konten: (
      <div className="flex h-full flex-col items-center justify-end text-center text-white">
        <Stiker miring={-4} className="text-sm">
          💌 Kamu diundang!
        </Stiker>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] opacity-90">The Wedding of</p>
        <h1 className={`${script.className} mt-1 text-6xl leading-tight drop-shadow-lg`}>
          {pria} &amp; {wanita}
        </h1>
        <p className="mt-2 text-sm font-semibold drop-shadow">{formatTanggal(pertama.tanggal)}</p>
        {tamu && (
          <p className="mt-6 text-sm drop-shadow">
            Hai, <b>{tamu}</b> 👋
          </p>
        )}
        <p className="mt-10 animate-pulse text-xs font-semibold uppercase tracking-[0.25em]">Ketuk untuk membuka</p>
      </div>
    ),
  });

  // 2. Kutipan
  if (c.kutipan) {
    slides.push({
      id: "kutipan",
      latar: gradasi(),
      konten: (
        <div className={tengah}>
          <p className="text-6xl drop-shadow">❝</p>
          <p className="mt-2 max-w-xs text-xl font-semibold leading-relaxed drop-shadow">{c.kutipan}</p>
        </div>
      ),
    });
  }

  // 3. Mempelai
  [c.mempelai_pria, c.mempelai_wanita].forEach((m, j) => {
    slides.push({
      id: `mempelai-${j}`,
      latar: gradasi(),
      konten: (
        <div className={tengah}>
          <Stiker miring={j ? 3 : -3}>{j ? "Mempelai Wanita 👰" : "Mempelai Pria 🤵"}</Stiker>
          <div className="mt-8 flex h-36 w-36 items-center justify-center rounded-full border-4 border-white/80 bg-white/20 backdrop-blur">
            <span className={`${script.className} text-7xl drop-shadow`}>{m.panggilan.charAt(0)}</span>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold drop-shadow">{m.nama}</h2>
          <p className="mt-2 max-w-xs text-sm font-semibold opacity-90">{m.orang_tua}</p>
        </div>
      ),
    });
  });

  // 4. Hitung mundur
  const fotoHitung = c.galeri[0];
  slides.push({
    id: "hitung",
    latar: fotoHitung ?? gradasi(),
    foto: !!fotoHitung,
    konten: (
      <div className={`${tengah} gap-6`}>
        <h2 className={judulBesar}>Save the date! 🗓️</h2>
        <StikerHitungMundur tanggal={pertama.tanggal} judul={`Menuju hari ${judul}`} />
        <LinkStiker href={linkKalender(pertama, judul)} label="Simpan ke kalender" />
      </div>
    ),
  });

  // 5. Kisah cinta
  c.kisah.forEach((k, j) => {
    slides.push({
      id: `kisah-${j}`,
      latar: k.foto ?? gradasi(),
      foto: !!k.foto,
      konten: (
        <div className="flex h-full flex-col justify-end text-white">
          {k.tanggal && (
            <Stiker miring={-3} className="self-start text-xs">
              {k.tanggal}
            </Stiker>
          )}
          <h2 className={`${judulBesar} mt-3`}>{k.judul}</h2>
          <p className="mt-2 text-sm font-semibold leading-relaxed drop-shadow">{k.cerita}</p>
        </div>
      ),
    });
  });

  // 6. Acara
  c.acara.forEach((a, j) => {
    slides.push({
      id: `acara-${j}`,
      latar: gradasi(),
      konten: (
        <div className={`${tengah} gap-5`}>
          <Stiker miring={-2} className="text-xl">
            {a.nama}
          </Stiker>
          <div className="rounded-3xl bg-white/20 px-6 py-5 backdrop-blur">
            <p className="text-sm font-semibold opacity-90">{formatTanggal(a.tanggal)}</p>
            <p className="text-5xl font-extrabold drop-shadow">{formatJam(a.tanggal).replace(" WIB", "")}</p>
            <p className="text-xs font-semibold uppercase tracking-widest opacity-90">WIB</p>
          </div>
          <Stiker miring={2} className="max-w-[300px] text-sm">
            📍 {a.lokasi}
            <span className="mt-0.5 block text-xs font-semibold text-[#555]">{a.alamat}</span>
          </Stiker>
          <div className="flex flex-wrap justify-center gap-2">
            {a.maps_url && <LinkStiker href={a.maps_url} label="Lihat lokasi" />}
            <LinkStiker href={linkKalender(a, judul)} label="Kalender" />
          </div>
        </div>
      ),
    });
  });

  // 7. Dress code
  if (c.dress_code) {
    slides.push({
      id: "dresscode",
      latar: gradasi(),
      konten: (
        <div className={`${tengah} gap-5`}>
          <h2 className={judulBesar}>Dress code 👗</h2>
          {c.dress_code.keterangan && <Stiker className="text-base">{c.dress_code.keterangan}</Stiker>}
          <div className="flex gap-3">
            {c.dress_code.warna.map((w, i) => (
              <span key={i} className="h-14 w-14 rounded-full border-4 border-white shadow-lg" style={{ backgroundColor: w }} />
            ))}
          </div>
        </div>
      ),
    });
  }

  // 8. Galeri: satu foto per slide (maks. 10)
  const fotoGaleri = c.galeri.slice(0, 10);
  fotoGaleri.forEach((src, j) => {
    slides.push({
      id: `galeri-${j}`,
      latar: src,
      foto: true,
      durasi: 4000,
      konten: (
        <div className="flex h-full flex-col justify-end">
          <Stiker miring={-3} className="self-start text-xs">
            📸 {j + 1}/{fotoGaleri.length}
          </Stiker>
        </div>
      ),
    });
  });

  // 9. Live streaming
  if (c.live_streaming) {
    slides.push({
      id: "live",
      latar: gradasi(),
      konten: (
        <div className={`${tengah} gap-5`}>
          <Stiker miring={-3} className="bg-[#e1306c] text-white">
            🔴 LIVE
          </Stiker>
          <h2 className={judulBesar}>Tidak dapat hadir?</h2>
          <p className="max-w-xs text-sm font-semibold opacity-90">
            {c.live_streaming.keterangan ?? `Saksikan momen bahagia kami melalui ${c.live_streaming.platform}.`}
          </p>
          <LinkStiker href={c.live_streaming.url} label={`Tonton di ${c.live_streaming.platform}`} />
        </div>
      ),
    });
  }

  // 10. RSVP
  slides.push({
    id: "rsvp",
    latar: gradasi(),
    interaktif: true,
    konten: (
      <div className={tengah}>
        <div className={gulir}>
          <h2 className={judulBesar}>RSVP 💌</h2>
          <StikerRsvp slug={slug} tamu={tamu} />
        </div>
      </div>
    ),
  });

  // 11. QR
  if (kartu) {
    slides.push({
      id: "qr",
      latar: gradasi(),
      interaktif: true,
      konten: (
        <div className={tengah}>
          <div className={gulir}>
            <h2 className={judulBesar}>Tiket masukmu 🎟️</h2>
            <div className={`${kartuPutih} text-center`}>
              <div className="[&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: kartu.qrSvg }} />
              <p className="mt-3 text-lg font-extrabold">{kartu.nama}</p>
              <p className="text-xs tracking-[0.4em] text-[#8a8a8e]">{kartu.kode}</p>
            </div>
            <p className="text-xs font-semibold opacity-90">Screenshot & tunjukkan di meja penerima tamu</p>
          </div>
        </div>
      ),
    });
  }

  // 12. Amplop & kado
  if (c.amplop.length > 0 || c.alamat_kado) {
    slides.push({
      id: "amplop",
      latar: gradasi(),
      interaktif: true,
      konten: (
        <div className={tengah}>
          <div className={gulir}>
            <h2 className={judulBesar}>Tanda kasih 🎁</h2>
            <p className="max-w-xs text-sm font-semibold opacity-90">
              Doa restu Anda adalah karunia terindah. Jika ingin memberi tanda kasih:
            </p>
            {c.amplop.map((r) => (
              <div key={r.nomor} className={kartuPutih}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8a8a8e]">{r.bank}</p>
                <p className="mt-1 text-xl font-extrabold tracking-wider">{r.nomor}</p>
                <p className="text-sm text-[#555]">a.n. {r.atas_nama}</p>
                <CopyButton teks={r.nomor} />
              </div>
            ))}
            {c.alamat_kado && (
              <div className={kartuPutih}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8a8a8e]">Kirim kado 📦</p>
                <p className="mt-1 font-extrabold">{c.alamat_kado.penerima}</p>
                {c.alamat_kado.no_hp && <p className="text-sm text-[#555]">{c.alamat_kado.no_hp}</p>}
                <p className="mt-1 whitespace-pre-line text-sm text-[#555]">{c.alamat_kado.alamat}</p>
                <CopyButton
                  label="Salin alamat"
                  teks={`${c.alamat_kado.penerima}${c.alamat_kado.no_hp ? ` (${c.alamat_kado.no_hp})` : ""}\n${c.alamat_kado.alamat}`}
                />
              </div>
            )}
          </div>
        </div>
      ),
    });
  }

  // 13. Ucapan
  slides.push({
    id: "ucapan",
    latar: gradasi(),
    interaktif: true,
    konten: (
      <div className={tengah}>
        <div className={gulir}>
          <StikerUcapan slug={slug} tamu={tamu} awal={ucapan} />
        </div>
      </div>
    ),
  });

  // 14. Turut mengundang
  if (c.turut_mengundang.length > 0) {
    slides.push({
      id: "turut",
      latar: gradasi(),
      konten: (
        <div className={`${tengah} gap-4`}>
          <Stiker miring={-2}>Turut mengundang</Stiker>
          <ul className="grid gap-1 text-sm font-semibold drop-shadow">
            {c.turut_mengundang.map((nama, i) => (
              <li key={i}>{nama}</li>
            ))}
          </ul>
        </div>
      ),
    });
  }

  // 15. Penutup
  slides.push({
    id: "penutup",
    latar: c.foto_sampul ?? gradasi(),
    foto: !!c.foto_sampul,
    konten: (
      <div className={`${tengah} pb-16`}>
        <p className="text-5xl">🤍</p>
        <h2 className={`${judulBesar} mt-3`}>Terima kasih!</h2>
        <p className="mt-2 max-w-xs text-sm font-semibold opacity-90">
          Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i
        </p>
        <p className={`${script.className} mt-5 text-5xl drop-shadow-lg`}>
          {pria} &amp; {wanita}
        </p>
        <a href="/" className={`${AKTIF} mt-8 text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70`}>
          Dibuat oleh Undangan Digital
        </a>
      </div>
    ),
  });

  return (
    <div className={sans.className}>
      <StoryPlayer
        slides={slides}
        judul={judul}
        subjudul={`Undangan pernikahan · ${tanggalPendek}`}
        avatar={c.foto_sampul}
        inisial={`${pria.charAt(0)}${wanita.charAt(0)}`}
        musik={c.musik}
      />
    </div>
  );
}