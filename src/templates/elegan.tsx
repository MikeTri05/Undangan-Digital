import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";
import type { TemplateProps } from "./types";
import type { InvitationContent } from "@/lib/invitation-schema";
import { formatTanggal, formatJam } from "@/lib/format";
import Countdown from "@/components/undangan/countdown";
import CopyButton from "@/components/undangan/copy-button";
import RsvpForm from "@/components/undangan/rsvp-form";
import Wishes from "@/components/undangan/wishes";
import Gerbang from "@/components/undangan/gerbang";
import Reveal from "@/components/undangan/reveal";
import { Sudut, Pemisah } from "./ornamen";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});
const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });

const KREM = "text-[#efe6d2]";
const EMAS = "text-[#d4af61]";
const tombolEmas =
  "inline-block rounded-full bg-[linear-gradient(90deg,#b8892d,#f5dc96,#b8892d)] bg-[length:200%_100%] px-7 py-2.5 text-xs font-medium uppercase tracking-[0.25em] text-[#0f0d0a] transition-[background-position] duration-700 hover:bg-right";

function Judul({ kecil, besar }: { kecil: string; besar: string }) {
  return (
    <div className="text-center">
      <p className={`text-[11px] uppercase tracking-[0.4em] ${EMAS}`}>{kecil}</p>
      <h2 className={`${script.className} emas-teks mt-2 px-4 py-2 text-5xl leading-normal sm:text-6xl`}>
        {besar}
      </h2>
      <Pemisah className="mt-3" />
    </div>
  );
}

function Mempelai({ m }: { m: InvitationContent["mempelai_pria"] }) {
  return (
    <div className="text-center">
      <div className="mx-auto h-24 w-24 rounded-full border border-[#d4af61]/50 p-1.5">
        <div className="flex h-full w-full items-center justify-center rounded-full border border-[#d4af61]/25">
          <span className={`${script.className} emas-teks px-2 text-5xl`}>{m.panggilan.charAt(0)}</span>
        </div>
      </div>
      <h3 className={`${serif.className} mt-6 text-3xl ${KREM}`}>{m.nama}</h3>
      <p className={`mt-3 text-sm font-light leading-relaxed ${KREM} opacity-60`}>{m.orang_tua}</p>
    </div>
  );
}

export default function Elegan({ slug, content: c, tamu, ucapan }: TemplateProps) {
  const pertama = c.acara[0];
  const pria = c.mempelai_pria.panggilan;
  const wanita = c.mempelai_wanita.panggilan;
  const latarFoto = c.foto_sampul ? { backgroundImage: `url(${c.foto_sampul})` } : undefined;
  const sudutCls = "absolute h-20 w-20 sm:h-28 sm:w-28";

  const sampul = (
    <div
      className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-[#0f0d0a] bg-cover bg-center px-8 text-center"
      style={latarFoto}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,13,10,0.55),rgba(15,13,10,0.95))]" />
      <Sudut className={`${sudutCls} left-4 top-4`} />
      <Sudut className={`${sudutCls} right-4 top-4 -scale-x-100`} />
      <Sudut className={`${sudutCls} bottom-4 left-4 -scale-y-100`} />
      <Sudut className={`${sudutCls} bottom-4 right-4 -scale-100`} />

      <div className="relative -mt-16">
        <p className={`text-[11px] uppercase tracking-[0.5em] ${EMAS}`}>The Wedding of</p>
        <h1 className={`${script.className} emas-teks mt-4 px-4 py-2 text-6xl leading-normal sm:text-7xl`}>
          {pria} &amp; {wanita}
        </h1>
        <p className={`${serif.className} mt-1 text-lg tracking-widest ${KREM} opacity-80`}>
          {formatTanggal(pertama.tanggal)}
        </p>
        {tamu && (
          <div className="mt-12">
            <p className={`text-xs tracking-wider ${KREM} opacity-60`}>Kepada Yth. Bapak/Ibu/Saudara/i</p>
            <p className={`${serif.className} mt-2 text-2xl ${KREM}`}>{tamu}</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Gerbang sampul={sampul}>
      <main className={`${sans.className} min-h-screen overflow-x-hidden bg-[#0f0d0a] ${KREM}`}>
        {/* Hero */}
        <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 text-center">
          {c.foto_sampul && (
            <div className="animasi-kenburns absolute inset-0 bg-cover bg-center" style={latarFoto} />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,13,10,0.35),rgba(15,13,10,0.85)_70%,#0f0d0a)]" />
          <Reveal className="relative">
            <p className={`text-[11px] uppercase tracking-[0.5em] ${EMAS}`}>Kami Akan Menikah</p>
            <h2 className={`${script.className} emas-teks mt-4 px-4 py-2 text-6xl leading-normal sm:text-8xl`}>
              {pria} &amp; {wanita}
            </h2>
            <Pemisah className="mt-2" />
            <p className={`${serif.className} mt-6 text-xl tracking-widest opacity-90`}>
              {formatTanggal(pertama.tanggal)}
            </p>
            <Countdown tanggal={pertama.tanggal} />
          </Reveal>
        </section>

        {/* Kutipan */}
        {c.kutipan && (
          <section className="px-8 py-24">
            <Reveal className="mx-auto max-w-xl text-center">
              <p className={`${script.className} emas-teks px-4 text-6xl leading-none`}>&ldquo;</p>
              <p className={`${serif.className} text-xl font-light italic leading-relaxed opacity-85 sm:text-2xl`}>
                {c.kutipan}
              </p>
              <Pemisah className="mt-10" />
            </Reveal>
          </section>
        )}

        {/* Mempelai */}
        <section className="bg-[radial-gradient(ellipse_at_top,rgba(212,175,97,0.08),transparent_60%)] px-6 py-24">
          <Reveal>
            <Judul kecil="Dengan memohon rahmat Tuhan" besar="Kedua Mempelai" />
          </Reveal>
          <div className="mx-auto mt-16 grid max-w-3xl items-center gap-12 sm:grid-cols-[1fr_auto_1fr]">
            <Reveal>
              <Mempelai m={c.mempelai_pria} />
            </Reveal>
            <Reveal tunda={200} className="text-center">
              <span className={`${script.className} emas-teks px-4 text-7xl`}>&amp;</span>
            </Reveal>
            <Reveal tunda={400}>
              <Mempelai m={c.mempelai_wanita} />
            </Reveal>
          </div>
        </section>

        {/* Acara */}
        <section className="bg-[#15120e] px-6 py-24">
          <Reveal>
            <Judul kecil="Save the Date" besar="Rangkaian Acara" />
          </Reveal>
          <div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2">
            {c.acara.map((a, i) => (
              <Reveal key={a.nama + a.tanggal} tunda={i * 150} className="h-full">
                <div className="h-full border border-[#d4af61]/40 p-2">
                  <div className="h-full border border-[#d4af61]/20 px-6 py-12 text-center">
                    <h3 className={`${script.className} emas-teks px-4 py-1 text-4xl leading-normal`}>{a.nama}</h3>
                    <Pemisah className="my-5" />
                    <p className={`${serif.className} text-xl`}>{formatTanggal(a.tanggal)}</p>
                    <p className={`mt-1 text-sm tracking-[0.2em] ${EMAS}`}>{formatJam(a.tanggal)}</p>
                    <p className="mt-8 text-[11px] uppercase tracking-[0.3em] opacity-50">Bertempat di</p>
                    <p className={`${serif.className} mt-2 text-xl`}>{a.lokasi}</p>
                    <p className="mt-1 text-sm font-light opacity-60">{a.alamat}</p>
                    {a.maps_url && (
                      <a href={a.maps_url} target="_blank" rel="noopener noreferrer" className={`${tombolEmas} mt-8`}>
                        Lihat Lokasi
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Galeri */}
        {c.galeri.length > 0 && (
          <section className="px-4 py-24">
            <Reveal>
              <Judul kecil="Momen Bahagia" besar="Galeri" />
            </Reveal>
            <div className="mx-auto mt-16 max-w-4xl columns-2 gap-3 sm:columns-3">
              {c.galeri.map((src, i) => (
                <Reveal key={src} tunda={(i % 3) * 120} className="mb-3 break-inside-avoid overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" loading="lazy" className="w-full transition duration-700 hover:scale-105" />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* RSVP */}
        <section className="bg-[#15120e] px-6 py-24 text-center">
          <Reveal>
            <Judul kecil="RSVP" besar="Konfirmasi Kehadiran" />
            <p className="mx-auto mt-6 max-w-md text-sm font-light leading-relaxed opacity-70">
              Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir. Mohon konfirmasi
              kehadiran Anda.
            </p>
            <RsvpForm slug={slug} tamu={tamu} gelap />
          </Reveal>
        </section>

        {/* Amplop digital */}
        {c.amplop.length > 0 && (
          <section className="px-6 py-24 text-center">
            <Reveal>
              <Judul kecil="Tanda Kasih" besar="Amplop Digital" />
              <p className="mx-auto mt-6 max-w-md text-sm font-light leading-relaxed opacity-70">
                Doa restu Anda adalah karunia terindah bagi kami. Jika ingin memberi tanda kasih, dapat melalui:
              </p>
            </Reveal>
            <div className="mx-auto mt-12 grid max-w-md gap-5">
              {c.amplop.map((r, i) => (
                <Reveal key={r.nomor} tunda={i * 150}>
                  <div className="relative overflow-hidden rounded-2xl border border-[#d4af61]/40 bg-[linear-gradient(135deg,#1d1913,#0f0d0a)] p-6 text-left">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#d4af61]/10 blur-2xl" />
                    <p className={`text-xs uppercase tracking-[0.3em] ${EMAS}`}>{r.bank}</p>
                    <p className={`${serif.className} mt-8 text-2xl tracking-[0.15em]`}>{r.nomor}</p>
                    <p className="mt-1 text-sm font-light opacity-60">a.n. {r.atas_nama}</p>
                    <CopyButton teks={r.nomor} gelap />
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Ucapan */}
        <section className="bg-[#15120e] px-6 py-24 text-center">
          <Reveal>
            <Judul kecil="Doa & Ucapan" besar="Untuk Mempelai" />
            <Wishes slug={slug} tamu={tamu} awal={ucapan} gelap />
          </Reveal>
        </section>

        {/* Penutup */}
        <footer className="relative overflow-hidden px-6 py-24 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,97,0.1),transparent_60%)]" />
          <Reveal className="relative">
            <p className="mx-auto max-w-md text-sm font-light leading-relaxed opacity-70">
              Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.
            </p>
            <p className={`${script.className} emas-teks mt-8 px-4 py-2 text-5xl leading-normal`}>Terima Kasih</p>
            <Pemisah className="mt-4" />
            <p className={`${serif.className} mt-6 text-2xl tracking-widest`}>
              {pria} &amp; {wanita}
            </p>
            <a
              href="/"
              className="mt-16 inline-block text-[10px] uppercase tracking-[0.3em] opacity-40 transition hover:opacity-80"
            >
              Dibuat oleh Undangan Digital
            </a>
          </Reveal>
        </footer>
      </main>
    </Gerbang>
  );
}