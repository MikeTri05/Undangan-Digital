import type { CSSProperties } from "react";
import { Bodoni_Moda, Manrope } from "next/font/google";
import type { TemplateProps } from "./types";
import type { InvitationContent } from "@/lib/invitation-schema";
import { formatTanggal, formatJam } from "@/lib/format";
import { linkKalender } from "@/lib/kalender";
import CopyButton from "@/components/undangan/copy-button";
import RsvpForm from "@/components/undangan/rsvp-form";
import Wishes from "@/components/undangan/wishes";
import Reveal from "@/components/undangan/reveal";
import CrestPembuka from "@/components/undangan/crest-pembuka";
import GaleriGeser from "@/components/undangan/galeri-geser";
import TitikNavigasi from "@/components/undangan/titik-navigasi";
import HitungNias from "@/components/undangan/hitung-nias";
import { Crest, MotifHulayo, Bintang, Salafiga, BingkaiTawola, PolaKindro, LabelMotif } from "./ornamen-nias";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "600"] });

const tema = {
  "--u-aksen": "#c9a14a",
  "--u-aksen-terang": "#ecd28c",
  "--u-latar": "#0b0908",
  "--u-teks": "#f3ead8",
  "--u-tombol-teks": "#0b0908",
} as CSSProperties;

const EMAS = "text-[#c9a14a]";
const beludru = "bg-[radial-gradient(ellipse_at_center,#6b1219,#3d0a0e_75%)]";
const tombol =
  "inline-block bg-[linear-gradient(90deg,#8f6b2a,#ecd28c,#8f6b2a)] bg-[length:200%_100%] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#0b0908] transition-[background-position] duration-700 hover:bg-right";
const tombolGaris =
  "inline-block border border-[#c9a14a]/60 px-7 py-3 text-[11px] uppercase tracking-[0.35em] text-[#ecd28c] transition hover:bg-[#c9a14a] hover:text-[#0b0908]";

type Motif = { nama: string; arti: string };

function Judul({ kecil, besar, motif }: { kecil: string; besar: string; motif?: Motif }) {
  return (
    <div className="text-center">
      <p className={`text-[10px] uppercase tracking-[0.5em] ${EMAS}`}>{kecil}</p>
      <h2 className={`${bodoni.className} emas-foil mt-3 px-2 text-4xl leading-tight sm:text-5xl`}>{besar}</h2>
      <MotifHulayo className="mx-auto mt-5 h-4 w-40" />
      {motif && <LabelMotif nama={motif.nama} arti={motif.arti} className="mt-4" />}
    </div>
  );
}

function Medali({ m, label }: { m: InvitationContent["mempelai_pria"]; label: string }) {
  return (
    <div className="text-center">
      <div className="relative mx-auto h-40 w-40">
        <Bintang className="absolute inset-0 h-full w-full" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className={`${bodoni.className} emas-foil text-6xl italic`}>{m.panggilan.charAt(0)}</span>
        </span>
      </div>
      <p className={`mt-6 text-[10px] uppercase tracking-[0.4em] ${EMAS}`}>{label}</p>
      <h3 className={`${bodoni.className} mt-2 text-3xl`}>{m.nama}</h3>
      <p className="mt-3 text-sm font-light leading-relaxed opacity-70">{m.orang_tua}</p>
    </div>
  );
}

export default function Nias({ slug, content: c, tamu, ucapan, kartu }: TemplateProps) {
  const pertama = c.acara[0];
  const pria = c.mempelai_pria.panggilan;
  const wanita = c.mempelai_wanita.panggilan;
  const judulAcara = `${pria} & ${wanita}`;
  const adaAmplop = c.amplop.length > 0 || !!c.alamat_kado;
  const latarFoto = c.foto_sampul ? { backgroundImage: `url(${c.foto_sampul})` } : undefined;

  const navItems = [
    { id: "beranda", label: "Beranda" },
    { id: "mempelai", label: "Mempelai" },
    { id: "tanggal", label: "Tanggal" },
    ...(c.kisah.length > 0 ? [{ id: "kisah", label: "Kisah" }] : []),
    { id: "acara", label: "Acara" },
    ...(c.galeri.length > 0 ? [{ id: "galeri", label: "Galeri" }] : []),
    { id: "rsvp", label: "RSVP" },
    ...(kartu ? [{ id: "qr", label: "QR" }] : []),
    ...(adaAmplop ? [{ id: "amplop", label: "Amplop" }] : []),
    { id: "ucapan", label: "Ucapan" },
  ];

  const sampul = (
    <div className="mt-6 text-[#f3ead8]">
      <p className={`text-[10px] uppercase tracking-[0.5em] ${EMAS}`}>Ya&apos;ahowu · The Wedding of</p>
      <p className={`${bodoni.className} mt-3 text-3xl sm:text-4xl`}>
        {pria} <span className={`italic ${EMAS}`}>&amp;</span> {wanita}
      </p>
      {tamu && (
        <div className="mt-6">
          <p className="text-[10px] uppercase tracking-[0.35em] opacity-60">Kepada Yth.</p>
          <p className={`${bodoni.className} mt-1 text-xl italic`}>{tamu}</p>
        </div>
      )}
    </div>
  );

  return (
    <div style={tema} className={manrope.className}>
      <CrestPembuka
        inisial={`${pria.charAt(0)}${wanita.charAt(0)}`}
        fontInisial={bodoni.className}
        sampul={sampul}
        musik={c.musik}
      >
        <main className="min-h-screen overflow-x-hidden bg-[#0b0908] text-[#f3ead8]">
          {/* Beranda */}
          <section id="beranda" className="relative min-h-svh overflow-hidden">
            {c.foto_sampul && <div className="animasi-kenburns absolute inset-0 bg-cover bg-center" style={latarFoto} />}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,9,8,0.6),rgba(11,9,8,0.3)_40%,rgba(11,9,8,0.97))]" />
            <p className="absolute left-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] uppercase tracking-[0.6em] text-[#c9a14a]/80 [writing-mode:vertical-rl] sm:block">
              Ya&apos;ahowu · Undangan Pernikahan
            </p>
            <div className="relative flex min-h-svh flex-col items-center justify-end px-6 pb-16 text-center">
              <Reveal>
                <Crest className="mx-auto w-24" />
                <p className={`mt-6 text-[10px] uppercase tracking-[0.5em] ${EMAS}`}>The Wedding of</p>
                <h1 className={`${bodoni.className} emas-foil mt-3 px-2 text-5xl leading-tight sm:text-7xl`}>
                  {pria} <span className="italic">&amp;</span> {wanita}
                </h1>
                <MotifHulayo className="mx-auto mt-6 h-4 w-48" />
                <p className="mt-6 text-xs uppercase tracking-[0.3em]">{formatTanggal(pertama.tanggal)}</p>
              </Reveal>
            </div>
          </section>

          {/* Salam & kutipan */}
          <section className="px-8 py-24 text-center">
            <Reveal className="mx-auto max-w-xl">
              <p className={`${bodoni.className} emas-foil text-5xl italic`}>Ya&apos;ahowu</p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.4em] opacity-60">salam dan berkat bagi kita semua</p>
              {c.kutipan && (
                <p className={`${bodoni.className} mt-10 text-xl italic leading-relaxed opacity-90`}>{c.kutipan}</p>
              )}
              <Bintang className="mx-auto mt-10 h-10 w-10" />
            </Reveal>
          </section>

          {/* Mempelai */}
          <section id="mempelai" className={`scroll-mt-4 px-6 py-24 ${beludru}`}>
            <Reveal>
              <Judul
                kecil="Dengan memohon berkat Tuhan"
                besar="Kedua Mempelai"
                motif={{ nama: "Ni'osalafiga", arti: "kesetiaan yang saling mengikat" }}
              />
            </Reveal>
            <div className="mx-auto mt-16 grid max-w-4xl items-center gap-10 sm:grid-cols-[1fr_auto_1fr]">
              <Reveal>
                <Medali m={c.mempelai_pria} label="Mempelai Pria" />
              </Reveal>
              <Reveal tunda={200}>
                <Salafiga className="mx-auto h-8 w-32" />
              </Reveal>
              <Reveal tunda={400}>
                <Medali m={c.mempelai_wanita} label="Mempelai Wanita" />
              </Reveal>
            </div>
          </section>

          {/* Tanggal & hitung mundur */}
          <section id="tanggal" className="scroll-mt-4 px-6 py-24 text-center">
            <Reveal>
              <Judul
                kecil="Menuju Hari Bahagia"
                besar={formatTanggal(pertama.tanggal)}
                motif={{ nama: "Ni'ondröfi", arti: "bintang, terang bagi kehidupan" }}
              />
              <HitungNias tanggal={pertama.tanggal} />
              <a
                href={linkKalender(pertama, judulAcara)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${tombolGaris} mt-12`}
              >
                Simpan Tanggal
              </a>
            </Reveal>
          </section>

          {/* Kisah */}
          {c.kisah.length > 0 && (
            <section id="kisah" className="scroll-mt-4 px-6 py-24">
              <Reveal>
                <Judul
                  kecil="Perjalanan Kami"
                  besar="Kisah Cinta"
                  motif={{ nama: "Ni'ohulayo", arti: "perjuangan hidup & keberanian" }}
                />
              </Reveal>
              <div className="relative mx-auto mt-16 max-w-2xl">
                <div className="absolute bottom-0 left-4 top-0 w-px bg-[linear-gradient(180deg,transparent,#c9a14a,transparent)]" />
                {c.kisah.map((k, i) => (
                  <Reveal key={i} className="relative mb-14 pl-14">
                    <svg viewBox="0 0 24 32" className="absolute left-[5px] top-0 h-8 w-6" aria-hidden="true">
                      <path d="M12 0 L22 22 L12 32 L2 22 Z" fill="#0b0908" stroke="#c9a14a" />
                    </svg>
                    {k.tanggal && <p className={`text-[10px] uppercase tracking-[0.35em] ${EMAS}`}>{k.tanggal}</p>}
                    <h3 className={`${bodoni.className} mt-1 text-2xl`}>{k.judul}</h3>
                    {k.foto && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={k.foto}
                        alt=""
                        loading="lazy"
                        className="mt-4 aspect-video w-full border border-[#c9a14a]/40 object-cover"
                      />
                    )}
                    <p className="mt-3 whitespace-pre-line text-sm font-light leading-relaxed opacity-80">{k.cerita}</p>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Acara */}
          <section id="acara" className={`scroll-mt-4 px-6 py-24 ${beludru}`}>
            <Reveal>
              <Judul
                kecil="Waktu & Tempat"
                besar="Rangkaian Acara"
                motif={{ nama: "Ni'otawöla", arti: "kebesaran & kebangsawanan" }}
              />
            </Reveal>
            <div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2">
              {c.acara.map((a, i) => (
                <Reveal key={a.nama + a.tanggal} tunda={i * 150} className="h-full">
                  <BingkaiTawola className="h-full bg-[#0b0908]/70">
                    <div className="relative h-16 overflow-hidden border-b border-[#c9a14a]/30">
                      <PolaKindro id={`kindro-acara-${i}`} className="absolute inset-0 h-full w-full opacity-40" />
                      <p className={`${bodoni.className} relative flex h-full items-center justify-center text-2xl ${EMAS}`}>
                        {a.nama}
                      </p>
                    </div>
                    <div className="px-6 py-10 text-center">
                      <p className={`${bodoni.className} text-xl`}>{formatTanggal(a.tanggal)}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.35em] text-[#ecd28c]">{formatJam(a.tanggal)}</p>
                      <div className="mx-auto my-6 h-px w-12 bg-[#c9a14a]/50" />
                      <p className="text-[10px] uppercase tracking-[0.35em] opacity-60">Bertempat di</p>
                      <p className={`${bodoni.className} mt-2 text-lg`}>{a.lokasi}</p>
                      <p className="mt-1 text-sm font-light opacity-70">{a.alamat}</p>
                      <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {a.maps_url && (
                          <a href={a.maps_url} target="_blank" rel="noopener noreferrer" className={tombol}>
                            Lokasi
                          </a>
                        )}
                        <a
                          href={linkKalender(a, judulAcara)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={tombolGaris}
                        >
                          Kalender
                        </a>
                      </div>
                    </div>
                  </BingkaiTawola>
                </Reveal>
              ))}
            </div>

            {c.dress_code && (
              <Reveal className="mx-auto mt-14 max-w-md text-center">
                <p className={`text-[10px] uppercase tracking-[0.4em] ${EMAS}`}>Dress Code</p>
                {c.dress_code.keterangan && <p className={`${bodoni.className} mt-2 text-xl`}>{c.dress_code.keterangan}</p>}
                <div className="mt-5 flex justify-center gap-4">
                  {c.dress_code.warna.map((w, i) => (
                    <span key={i} className="h-9 w-9 rotate-45 border border-[#ecd28c]" style={{ backgroundColor: w }} />
                  ))}
                </div>
              </Reveal>
            )}
          </section>

          {/* Live streaming */}
          {c.live_streaming && (
            <section className="px-6 py-20 text-center">
              <Reveal className="mx-auto max-w-md">
                <BingkaiTawola className="px-6 py-10">
                  <p className={`text-[10px] uppercase tracking-[0.4em] ${EMAS}`}>Siaran Langsung</p>
                  <p className={`${bodoni.className} mt-3 text-2xl`}>Tidak dapat hadir?</p>
                  <p className="mt-3 text-sm font-light opacity-75">
                    {c.live_streaming.keterangan ?? `Saksikan momen bahagia kami melalui ${c.live_streaming.platform}.`}
                  </p>
                  <a
                    href={c.live_streaming.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tombol} mt-6`}
                  >
                    Tonton di {c.live_streaming.platform}
                  </a>
                </BingkaiTawola>
              </Reveal>
            </section>
          )}

          {/* Galeri */}
          {c.galeri.length > 0 && (
            <section id="galeri" className="scroll-mt-4 py-24">
              <Reveal className="px-6">
                <Judul kecil="Momen Bahagia" besar="Galeri" />
              </Reveal>
              <div className="mt-14">
                <GaleriGeser foto={c.galeri} />
              </div>
            </section>
          )}

          {/* RSVP */}
          <section id="rsvp" className={`scroll-mt-4 px-6 py-24 text-center ${beludru}`}>
            <Reveal>
              <Judul kecil="Konfirmasi" besar="Kehadiran" />
              <p className="mx-auto mt-6 max-w-md text-sm font-light opacity-75">
                Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.
              </p>
              <RsvpForm slug={slug} tamu={tamu} varian="nias" />
            </Reveal>
          </section>

          {/* QR */}
          {kartu && (
            <section id="qr" className="scroll-mt-4 px-6 py-24 text-center">
              <Reveal>
                <Judul kecil="Kartu Masuk" besar="Tamu Kehormatan" />
                <div className="mx-auto mt-12 w-64">
                  <BingkaiTawola className="bg-[#f3ead8] p-5">
                    <div className="[&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: kartu.qrSvg }} />
                    <p className={`${bodoni.className} mt-3 text-lg text-[#0b0908]`}>{kartu.nama}</p>
                    <p className="text-[10px] tracking-[0.4em] text-[#0b0908]/60">{kartu.kode}</p>
                  </BingkaiTawola>
                </div>
                <p className="mt-8 text-xs font-light opacity-60">Tunjukkan kepada penerima tamu saat tiba di lokasi.</p>
              </Reveal>
            </section>
          )}

          {/* Amplop & kado */}
          {adaAmplop && (
            <section id="amplop" className="scroll-mt-4 px-6 py-24 text-center">
              <Reveal>
                <Judul
                  kecil="Tanda Kasih"
                  besar="Amplop Digital"
                  motif={{ nama: "Ni'okindrö", arti: "emas & kekayaan" }}
                />
                <p className="mx-auto mt-6 max-w-md text-sm font-light opacity-75">
                  Doa restu Anda adalah karunia terindah bagi kami. Jika ingin memberi tanda kasih, dapat melalui:
                </p>
              </Reveal>
              <div className="mx-auto mt-12 grid max-w-md gap-6">
                {c.amplop.map((r, i) => (
                  <Reveal key={r.nomor} tunda={i * 150}>
                    <div className="relative overflow-hidden border border-[#c9a14a]/50 bg-[#0b0908] p-7 text-left">
                      <PolaKindro id={`kindro-amplop-${i}`} className="absolute inset-0 h-full w-full opacity-[0.12]" />
                      <div className="relative">
                        <p className={`text-[10px] uppercase tracking-[0.4em] ${EMAS}`}>{r.bank}</p>
                        <p className={`${bodoni.className} emas-foil mt-6 text-3xl tracking-wider`}>{r.nomor}</p>
                        <p className="mt-1 text-sm font-light opacity-70">a.n. {r.atas_nama}</p>
                        <CopyButton teks={r.nomor} gelap />
                      </div>
                    </div>
                  </Reveal>
                ))}
                {c.alamat_kado && (
                  <Reveal tunda={c.amplop.length * 150}>
                    <BingkaiTawola className="p-7 text-left">
                      <p className={`text-[10px] uppercase tracking-[0.4em] ${EMAS}`}>Kirim Kado</p>
                      <p className={`${bodoni.className} mt-3 text-xl`}>{c.alamat_kado.penerima}</p>
                      {c.alamat_kado.no_hp && <p className="text-sm opacity-60">{c.alamat_kado.no_hp}</p>}
                      <p className="mt-2 whitespace-pre-line text-sm font-light opacity-80">{c.alamat_kado.alamat}</p>
                      <CopyButton
                        gelap
                        label="Salin alamat"
                        teks={`${c.alamat_kado.penerima}${c.alamat_kado.no_hp ? ` (${c.alamat_kado.no_hp})` : ""}\n${c.alamat_kado.alamat}`}
                      />
                    </BingkaiTawola>
                  </Reveal>
                )}
              </div>
            </section>
          )}

          {/* Ucapan */}
          <section id="ucapan" className={`scroll-mt-4 px-6 py-24 text-center ${beludru}`}>
            <Reveal>
              <Judul
                kecil="Doa & Ucapan"
                besar="Pesan Restu"
                motif={{ nama: "Ni'otalakhoi", arti: "pelindung & kedamaian" }}
              />
              <Wishes slug={slug} tamu={tamu} awal={ucapan} varian="nias" />
            </Reveal>
          </section>

          {/* Turut mengundang */}
          {c.turut_mengundang.length > 0 && (
            <section className="px-6 py-20 text-center">
              <Reveal>
                <Judul kecil="Turut Mengundang" besar="Keluarga Besar" />
                <ul className="mx-auto mt-8 grid max-w-md gap-2">
                  {c.turut_mengundang.map((n, i) => (
                    <li key={i} className={`${bodoni.className} text-lg opacity-90`}>
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          )}

          {/* Penutup */}
          <footer className={`px-6 pb-24 pt-24 text-center ${beludru}`}>
            <Reveal>
              <Crest className="mx-auto w-28" />
              <p className={`${bodoni.className} emas-foil mt-8 text-5xl italic`}>Saohagölö</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.4em] opacity-70">terima kasih</p>
              <p className="mx-auto mt-6 max-w-md text-sm font-light opacity-85">
                Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih.
              </p>
              <p className={`${bodoni.className} mt-8 text-2xl`}>
                {pria} <span className={`italic ${EMAS}`}>&amp;</span> {wanita}
              </p>
              <a
                href="/"
                className="mt-14 inline-block text-[10px] uppercase tracking-[0.35em] opacity-50 transition hover:opacity-90"
              >
                Dibuat oleh Undangan Digital
              </a>
            </Reveal>
          </footer>
        </main>

        <TitikNavigasi items={navItems} />
      </CrestPembuka>
    </div>
  );
}