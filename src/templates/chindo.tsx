import type { CSSProperties } from "react";
import { Marcellus, Noto_Serif_SC, Lato } from "next/font/google";
import type { TemplateProps } from "./types";
import type { InvitationContent } from "@/lib/invitation-schema";
import { formatTanggal, formatJam } from "@/lib/format";
import { linkKalender } from "@/lib/kalender";
import CopyButton from "@/components/undangan/copy-button";
import RsvpForm from "@/components/undangan/rsvp-form";
import Wishes from "@/components/undangan/wishes";
import Reveal from "@/components/undangan/reveal";
import NavLentera, { type ItemLentera } from "@/components/undangan/nav-lentera";
import PintuXi from "@/components/undangan/pintu-xi";
import GaleriBulan from "@/components/undangan/galeri-bulan";
import HitungLentera from "@/components/undangan/hitung-lentera";
import { Lentera, SegelXi, Awan, PemisahAwan, RodaShio, SudutHuiwen, RantingMei } from "./ornamen-chindo";
import { cariShio } from "@/lib/shio";

const judul = Marcellus({ subsets: ["latin"], weight: "400" });
const hanzi = Noto_Serif_SC({ weight: ["500", "700"], preload: false });
const teks = Lato({ subsets: ["latin"], weight: ["300", "400", "700"] });

const tema = {
  "--u-aksen": "#b0151c",
  "--u-aksen-terang": "#b0151c",
  "--u-latar": "#fbf3e4",
  "--u-teks": "#3b1a12",
  "--u-tombol-teks": "#fbf3e4",
  "--u-kotak": "rgba(255,255,255,0.8)",
  "--u-lightbox": "#ffffff",
} as CSSProperties;

const MERAH = "text-[#b0151c]";
const kartu = "rounded-2xl bg-white shadow-[0_16px_40px_-22px_rgba(59,26,18,0.45)]";
const tombol =
  "inline-block rounded-lg bg-[#b0151c] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#fbf3e4] shadow transition hover:bg-[#8f1016]";
const tombolGaris =
  "inline-block rounded-lg border border-[#b0151c] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#b0151c] transition hover:bg-[#b0151c] hover:text-[#fbf3e4]";

/* Section dengan ornamen latar di belakang konten */
const SEKSI = "relative isolate overflow-hidden";

function Sudut4({ warna = "text-[#d9a441]/45" }: { warna?: string }) {
  const c = `pointer-events-none absolute -z-10 h-12 w-12 sm:h-16 sm:w-16 ${warna}`;
  return (
    <>
      <SudutHuiwen className={`${c} left-3 top-3 sm:left-6 sm:top-6`} />
      <SudutHuiwen className={`${c} right-3 top-3 rotate-90 sm:right-6 sm:top-6`} />
      <SudutHuiwen className={`${c} bottom-3 right-3 rotate-180 sm:bottom-6 sm:right-6`} />
      <SudutHuiwen className={`${c} bottom-3 left-3 -rotate-90 sm:bottom-6 sm:left-6`} />
    </>
  );
}

function AwanLatar({ className, warna, tunda = "0s" }: { className: string; warna?: string; tunda?: string }) {
  return (
    <div className={`pointer-events-none absolute -z-10 ${className}`} aria-hidden="true">
      <div className="melayang" style={{ animationDelay: tunda }}>
        <Awan className="h-full w-full" warna={warna} />
      </div>
    </div>
  );
}

function Judul({ aksara, kecil, besar }: { aksara?: string; kecil: string; besar: string }) {
  return (
    <div className="text-center">
      {aksara && <p className={`${hanzi.className} text-sm tracking-[0.5em] text-[#d9a441]`}>{aksara}</p>}
      <p className={`mt-1 text-[11px] uppercase tracking-[0.4em] ${MERAH}`}>{kecil}</p>
      <h2 className={`${judul.className} mt-3 text-4xl text-[#3b1a12] sm:text-5xl`}>{besar}</h2>
      <PemisahAwan className="mt-5" />
    </div>
  );
}

function Gulungan({ m, label }: { m: InvitationContent["mempelai_pria"]; label: string }) {
  const shio = cariShio(m.shio);

  return (
    <div className="flex w-56 flex-col items-center text-center">
      <div className="h-3 w-36 rounded-full bg-[#7d0d12] shadow" />
      <div className="relative flex min-h-[17rem] w-28 flex-col items-center justify-center bg-[linear-gradient(180deg,#b0151c,#8f1016)] px-3 py-8 shadow-lg">
        <div className="absolute inset-2 border border-[#d9a441]/60" />
        {m.nama_tionghoa ? (
          <p className={`${hanzi.className} text-4xl font-bold leading-snug text-[#f3d27a] [writing-mode:vertical-rl]`}>
            {m.nama_tionghoa}
          </p>
        ) : (
          <p className={`${judul.className} text-6xl text-[#f3d27a]`}>{m.panggilan.charAt(0)}</p>
        )}
      </div>
      <div className="h-3 w-36 rounded-full bg-[#7d0d12] shadow" />
      <p className={`mt-6 text-[11px] uppercase tracking-[0.35em] ${MERAH}`}>{label}</p>
      <h3 className={`${judul.className} mt-2 text-2xl`}>{m.nama}</h3>
      <p className="mt-2 text-sm font-light leading-relaxed opacity-75">{m.orang_tua}</p>
      {shio && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d9a441] bg-white/80 px-4 py-1.5 text-xs tracking-wide shadow-sm">
          <span className={`${hanzi.className} text-base font-bold text-[#b0151c]`}>{shio.hanzi}</span>
          Shio {shio.nama}
        </p>
      )}
    </div>
  );
}

export default function Chindo({ slug, content: c, tamu, ucapan, kartu: kartuMasuk }: TemplateProps) {
  const pertama = c.acara[0];
  const pria = c.mempelai_pria.panggilan;
  const wanita = c.mempelai_wanita.panggilan;
  const judulAcara = `${pria} & ${wanita}`;
  const adaAmplop = c.amplop.length > 0 || !!c.alamat_kado;
  const latarFoto = c.foto_sampul ? { backgroundImage: `url(${c.foto_sampul})` } : undefined;
  const namaHanzi = [c.mempelai_pria.nama_tionghoa, c.mempelai_wanita.nama_tionghoa].filter(Boolean);
  const shioPasangan = [cariShio(c.mempelai_pria.shio)?.hanzi, cariShio(c.mempelai_wanita.shio)?.hanzi].filter(
    (h): h is NonNullable<typeof h> => !!h,
  );  

  const navItems: ItemLentera[] = [
    { id: "mempelai", label: "Mempelai", hanzi: "新人" },
    { id: "acara", label: "Acara", hanzi: "婚礼" },
    ...(c.galeri.length > 0 ? [{ id: "galeri", label: "Galeri", hanzi: "相册" }] : []),
    { id: "rsvp", label: "RSVP", hanzi: "出席" },
    ...(kartuMasuk ? [{ id: "qr", label: "QR", hanzi: "入场" }] : []),
    ...(adaAmplop ? [{ id: "amplop", label: "Angpao", hanzi: "红包" }] : []),
    { id: "ucapan", label: "Ucapan", hanzi: "祝福" },
  ];

  const atas = (
    <>
      <p className="text-[10px] uppercase tracking-[0.4em] opacity-80">The Wedding of</p>
      <p className={`${judul.className} mt-1 text-2xl sm:text-3xl`}>
        {pria} &amp; {wanita}
      </p>
    </>
  );

  const bawah = (
    <>
      <p className="text-[10px] uppercase tracking-[0.3em] opacity-80">Kepada Yth.</p>
      <p className={`${judul.className} text-lg`}>{tamu ?? "Tamu Undangan"}</p>
    </>
  );

  return (
    <div style={tema} className={teks.className}>
      <PintuXi atas={atas} bawah={bawah} fontXi={hanzi.className} musik={c.musik}>
        <main className="relative isolate min-h-screen overflow-x-hidden bg-[#fbf3e4] text-[#3b1a12]">
          {/* Pola koin kuno di seluruh latar */}
          <div className="pola-koin pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(251,243,228,0)_0%,rgba(251,243,228,0.7)_70%)]"
            aria-hidden="true"
          />

          {/* Hero */}
          <section className={`${SEKSI} px-6 pb-20 pt-24 text-center`}>
            <AwanLatar className="left-[4%] top-[38%] h-12 w-28 opacity-50" />
            <AwanLatar className="right-[4%] top-[55%] h-10 w-24 opacity-40" tunda="-4s" />
            <AwanLatar className="bottom-6 left-[20%] h-10 w-24 opacity-30" tunda="-2s" warna="#b0151c" />
            <Lentera className="ayun absolute left-4 top-0 h-24 w-16 sm:left-16 sm:h-32 sm:w-24" />
            <Lentera className="ayun absolute right-4 top-0 h-20 w-14 [animation-delay:0.8s] sm:right-16 sm:h-28 sm:w-20" />
            <Reveal>
              <SegelXi font={hanzi.className} className="mx-auto h-24 w-24 text-5xl" />
              <p className={`mt-6 text-[11px] uppercase tracking-[0.4em] ${MERAH}`}>The Wedding of</p>
              <h1 className={`${judul.className} mt-3 text-5xl sm:text-6xl`}>
                {pria} <span className={MERAH}>&amp;</span> {wanita}
              </h1>
              {namaHanzi.length > 0 && (
                <p className={`${hanzi.className} mt-3 text-xl tracking-[0.3em] ${MERAH}`}>{namaHanzi.join(" · ")}</p>
              )}
              <PemisahAwan className="mt-6" />
              {c.foto_sampul && (
                <div className="mx-auto mt-10 h-72 w-72 overflow-hidden rounded-full border-[8px] border-[#b0151c] shadow-[0_0_0_3px_#d9a441,0_24px_48px_-20px_rgba(59,26,18,0.6)] sm:h-96 sm:w-96">
                  <div className="animasi-kenburns h-full w-full bg-cover bg-center" style={latarFoto} />
                </div>
              )}
              <p className={`${judul.className} mt-10 text-xl`}>{formatTanggal(pertama.tanggal)}</p>
            </Reveal>
          </section>

          {/* Berkat */}
          <section className={`${SEKSI} bg-[#b0151c] px-6 py-24 text-center text-[#fbf3e4]`}>
            <RodaShio
              font={hanzi.className}
              sorot={shioPasangan}
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[30rem] -translate-x-1/2 -translate-y-1/2 text-[#f3d27a]/15 sm:w-[38rem]"
            />
            <AwanLatar className="left-[3%] top-6 h-10 w-24 opacity-40" warna="#f3d27a" />
            <AwanLatar className="bottom-6 right-[3%] h-10 w-24 opacity-40" warna="#f3d27a" tunda="-5s" />
            <Reveal>
              <Awan className="mx-auto h-8 w-20" warna="#f3d27a" />
              <p className={`${hanzi.className} mt-6 text-5xl font-bold tracking-[0.3em] text-[#f3d27a]`}>百年好合</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.35em] opacity-80">
                Rukun dan bahagia hingga seratus tahun
              </p>
              {c.kutipan && (
                <p className={`${judul.className} mx-auto mt-8 max-w-xl text-lg leading-relaxed`}>{c.kutipan}</p>
              )}
            </Reveal>
          </section>

          {/* Mempelai */}
          <section id="mempelai" className={`${SEKSI} scroll-mt-4 px-6 py-24`}>
            <RodaShio
              font={hanzi.className}
              className="pointer-events-none absolute left-1/2 top-[58%] -z-10 w-[34rem] -translate-x-1/2 -translate-y-1/2 animate-[spin_180s_linear_infinite] text-[#b0151c]/[0.07] sm:w-[44rem]"
            />
            <Reveal>
              <Judul aksara="新郎 · 新娘" kecil="Kedua Mempelai" besar="Mempelai" />
            </Reveal>
            <div className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-10 sm:gap-16">
              <Reveal>
                <Gulungan m={c.mempelai_pria} label="Mempelai Pria" />
              </Reveal>
              <Reveal tunda={200} className="hidden sm:block">
                <SegelXi font={hanzi.className} className="h-16 w-16 text-3xl" emas />
              </Reveal>
              <Reveal tunda={400}>
                <Gulungan m={c.mempelai_wanita} label="Mempelai Wanita" />
              </Reveal>
            </div>
          </section>

          {/* Hari bahagia */}
          <section className={`${SEKSI} bg-white/60 px-6 py-24 text-center`}>
            <Sudut4 />
            <Reveal>
              <Judul aksara="吉日" kecil="Hari Bahagia" besar={formatTanggal(pertama.tanggal)} />
              <HitungLentera tanggal={pertama.tanggal} />
              <a
                href={linkKalender(pertama, judulAcara)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${tombolGaris} mt-10`}
              >
                Simpan Tanggal
              </a>
            </Reveal>
          </section>

          {/* Kisah */}
          {c.kisah.length > 0 && (
            <section className={`${SEKSI} px-6 py-24`}>
              <RantingMei className="pointer-events-none absolute -right-6 top-6 -z-10 w-52 opacity-50 sm:w-72" />
              <RantingMei className="pointer-events-none absolute -left-6 bottom-6 -z-10 w-44 -scale-x-100 rotate-180 opacity-40 sm:w-60" />
              <Reveal>
                <Judul aksara="爱情故事" kecil="Perjalanan Kami" besar="Kisah Cinta" />
              </Reveal>
              <div className="relative mx-auto mt-14 max-w-2xl">
                <div className="absolute bottom-0 left-5 top-0 w-px bg-[#d9a441]/60" />
                {c.kisah.map((k, i) => (
                  <Reveal key={i} className="relative mb-12 pl-16">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#b0151c] text-sm font-bold text-[#f3d27a] shadow">
                      {i + 1}
                    </div>
                    <div className={`overflow-hidden ${kartu}`}>
                      {k.foto && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={k.foto} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                      )}
                      <div className="p-6">
                        {k.tanggal && <p className={`text-[11px] uppercase tracking-[0.3em] ${MERAH}`}>{k.tanggal}</p>}
                        <h3 className={`${judul.className} mt-1 text-xl`}>{k.judul}</h3>
                        <p className="mt-2 whitespace-pre-line text-sm font-light leading-relaxed opacity-80">{k.cerita}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Acara */}
          <section id="acara" className={`${SEKSI} scroll-mt-4 px-6 py-24`}>
            <AwanLatar className="left-[2%] top-[12%] h-12 w-28 opacity-45" />
            <AwanLatar className="right-[2%] top-[45%] h-12 w-28 opacity-35" warna="#b0151c" tunda="-3s" />
            <AwanLatar className="bottom-[6%] left-[10%] h-10 w-24 opacity-40" tunda="-6s" />
            <Reveal>
              <Judul aksara="婚礼" kecil="Waktu & Tempat" besar="Rangkaian Acara" />
            </Reveal>
            <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2">
              {c.acara.map((a, i) => (
                <Reveal key={a.nama + a.tanggal} tunda={i * 150} className="h-full">
                  <div className={`h-full overflow-hidden ${kartu}`}>
                    <div className="relative bg-[#b0151c] px-6 py-6 text-center text-[#fbf3e4]">
                      <Awan className="absolute left-3 top-3 h-6 w-12 opacity-50" warna="#f3d27a" />
                      <Awan className="absolute bottom-3 right-3 h-6 w-12 -scale-x-100 opacity-50" warna="#f3d27a" />
                      <h3 className={`${judul.className} relative text-2xl`}>{a.nama}</h3>
                    </div>
                    <div className="px-6 py-8 text-center">
                      <p className={`${judul.className} text-lg`}>{formatTanggal(a.tanggal)}</p>
                      <p className={`mt-1 text-sm font-bold tracking-[0.15em] ${MERAH}`}>{formatJam(a.tanggal)}</p>
                      <div className="mx-auto my-5 h-px w-12 bg-[#d9a441]" />
                      <p className="font-bold">{a.lokasi}</p>
                      <p className="mt-1 text-sm font-light opacity-75">{a.alamat}</p>
                      <div className="mt-6 flex flex-wrap justify-center gap-2">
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
                  </div>
                </Reveal>
              ))}
            </div>

            {c.dress_code && (
              <Reveal className={`mx-auto mt-10 max-w-md px-6 py-8 text-center ${kartu}`}>
                <p className={`text-[11px] uppercase tracking-[0.35em] ${MERAH}`}>Dress Code</p>
                {c.dress_code.keterangan && <p className={`${judul.className} mt-2 text-lg`}>{c.dress_code.keterangan}</p>}
                <div className="mt-4 flex justify-center gap-3">
                  {c.dress_code.warna.map((w, i) => (
                    <span key={i} className="h-10 w-10 rounded-full border-4 border-white shadow" style={{ backgroundColor: w }} />
                  ))}
                </div>
              </Reveal>
            )}
          </section>

          {/* Live streaming */}
          {c.live_streaming && (
            <section className="px-6 py-12 text-center">
              <Reveal className={`mx-auto max-w-md px-6 py-10 ${kartu}`}>
                <p className={`text-[11px] uppercase tracking-[0.35em] ${MERAH}`}>Siaran Langsung</p>
                <p className={`${judul.className} mt-2 text-2xl`}>Tidak dapat hadir?</p>
                <p className="mt-3 text-sm font-light opacity-75">
                  {c.live_streaming.keterangan ?? `Saksikan momen bahagia kami melalui ${c.live_streaming.platform}.`}
                </p>
                <a href={c.live_streaming.url} target="_blank" rel="noopener noreferrer" className={`${tombol} mt-6`}>
                  Tonton di {c.live_streaming.platform}
                </a>
              </Reveal>
            </section>
          )}

          {/* Galeri */}
          {c.galeri.length > 0 && (
            <section id="galeri" className={`${SEKSI} scroll-mt-4 bg-white/60 px-6 py-24`}>
              <Sudut4 />
              <Reveal>
                <Judul aksara="相册" kecil="Momen Bahagia" besar="Galeri" />
              </Reveal>
              <Reveal className="mt-14">
                <GaleriBulan foto={c.galeri} />
              </Reveal>
            </section>
          )}

          {/* RSVP */}
          <section id="rsvp" className={`${SEKSI} scroll-mt-4 px-6 py-24 text-center`}>
            <RantingMei className="pointer-events-none absolute -left-4 top-4 -z-10 w-48 -scale-x-100 opacity-45 sm:w-64" />
            <AwanLatar className="bottom-[8%] right-[4%] h-12 w-28 opacity-40" tunda="-2s" />
            <Reveal className={`mx-auto max-w-xl border-t-4 border-[#b0151c] px-6 py-12 ${kartu}`}>
              <Judul aksara="敬请光临" kecil="Konfirmasi" besar="Kehadiran" />
              <p className="mx-auto mt-4 max-w-md text-sm font-light opacity-75">
                Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.
              </p>
              <RsvpForm slug={slug} tamu={tamu} varian="chindo" />
            </Reveal>
          </section>

          {/* QR */}
          {kartuMasuk && (
            <section id="qr" className="scroll-mt-4 px-6 py-24 text-center">
              <Reveal>
                <Judul aksara="入场券" kecil="Kartu Masuk" besar="QR Code" />
                <div className={`mx-auto mt-10 w-64 overflow-hidden ${kartu}`}>
                  <div className="bg-[#b0151c] py-2 text-[11px] uppercase tracking-[0.3em] text-[#f3d27a]">囍 · Tamu Undangan</div>
                  <div className="p-5">
                    <div className="[&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: kartuMasuk.qrSvg }} />
                    <p className={`${judul.className} mt-3 text-lg`}>{kartuMasuk.nama}</p>
                    <p className="text-xs tracking-[0.4em] opacity-60">{kartuMasuk.kode}</p>
                  </div>
                </div>
                <p className="mt-6 text-xs opacity-60">Tunjukkan kepada penerima tamu saat tiba di lokasi.</p>
              </Reveal>
            </section>
          )}

          {/* Angpao digital */}
          {adaAmplop && (
            <section id="amplop" className={`${SEKSI} scroll-mt-4 bg-white/60 px-6 py-24 text-center`}>
              <Sudut4 />
              <Reveal>
                <Judul aksara="红包" kecil="Tanda Kasih" besar="Angpao Digital" />
                <p className="mx-auto mt-5 max-w-md text-sm font-light opacity-75">
                  Doa restu Anda adalah karunia terindah bagi kami. Jika ingin memberi tanda kasih, dapat melalui:
                </p>
              </Reveal>
              <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-6">
                {c.amplop.map((r, i) => (
                  <Reveal key={r.nomor} tunda={i * 150}>
                    <div className="relative w-64 overflow-hidden rounded-2xl bg-[linear-gradient(160deg,#c41d24,#8f1016)] px-6 pb-6 pt-24 text-center text-[#fbf3e4] shadow-xl">
                      <svg viewBox="0 0 260 70" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full" aria-hidden="true">
                        <path d="M0 0 H260 V30 Q130 80 0 30 Z" fill="#a3121a" />
                      </svg>
                      <SegelXi font={hanzi.className} emas className="absolute left-1/2 top-9 h-14 w-14 -translate-x-1/2 text-2xl" />
                      <p className="text-[11px] uppercase tracking-[0.3em] text-[#f3d27a]">{r.bank}</p>
                      <p className={`${judul.className} mt-2 text-2xl tracking-wider`}>{r.nomor}</p>
                      <p className="text-sm opacity-80">a.n. {r.atas_nama}</p>
                      <div className="[&>button]:border-[#f3d27a]/70 [&>button]:text-[#f3d27a] [&>button:hover]:bg-[#f3d27a] [&>button:hover]:text-[#8f1016]">
                        <CopyButton teks={r.nomor} gelap />
                      </div>
                    </div>
                  </Reveal>
                ))}
                {c.alamat_kado && (
                  <Reveal tunda={c.amplop.length * 150}>
                    <div className={`w-64 p-6 text-left ${kartu}`}>
                      <p className={`text-[11px] uppercase tracking-[0.3em] ${MERAH}`}>Kirim Kado</p>
                      <p className={`${judul.className} mt-3 text-xl`}>{c.alamat_kado.penerima}</p>
                      {c.alamat_kado.no_hp && <p className="text-sm opacity-60">{c.alamat_kado.no_hp}</p>}
                      <p className="mt-2 whitespace-pre-line text-sm font-light opacity-80">{c.alamat_kado.alamat}</p>
                      <CopyButton
                        gelap
                        label="Salin alamat"
                        teks={`${c.alamat_kado.penerima}${c.alamat_kado.no_hp ? ` (${c.alamat_kado.no_hp})` : ""}\n${c.alamat_kado.alamat}`}
                      />
                    </div>
                  </Reveal>
                )}
              </div>
            </section>
          )}

          {/* Ucapan */}
          <section id="ucapan" className={`${SEKSI} scroll-mt-4 px-6 py-24 text-center`}>
            <Sudut4 warna="text-[#b0151c]/25" />
            <RantingMei className="pointer-events-none absolute -right-6 bottom-10 -z-10 w-48 rotate-180 opacity-40 sm:w-64" />
            <Reveal>
              <Judul aksara="祝福" kecil="Doa & Ucapan" besar="Pesan Restu" />
              <Wishes slug={slug} tamu={tamu} awal={ucapan} varian="chindo" />
            </Reveal>
          </section>

          {/* Turut mengundang */}
          {c.turut_mengundang.length > 0 && (
            <section className="px-6 py-16 text-center">
              <Reveal>
                <Judul aksara="敬邀" kecil="Turut Mengundang" besar="Keluarga Besar" />
                <ul className="mx-auto mt-8 grid max-w-md gap-2">
                  {c.turut_mengundang.map((n, i) => (
                    <li key={i} className={`${judul.className} text-lg`}>
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          )}

          {/* Penutup */}
          <footer className={`${SEKSI} bg-[#b0151c] px-6 pb-24 pt-24 text-center text-[#fbf3e4]`}>
            <Sudut4 warna="text-[#f3d27a]/40" />
            <AwanLatar className="left-[6%] top-[45%] h-10 w-24 opacity-40" warna="#f3d27a" />
            <AwanLatar className="right-[6%] top-[65%] h-10 w-24 opacity-40" warna="#f3d27a" tunda="-4s" />
            <Lentera className="ayun absolute left-6 top-0 h-20 w-14 sm:left-20" />
            <Lentera className="ayun absolute right-6 top-0 h-20 w-14 [animation-delay:0.8s] sm:right-20" />
            <Reveal>
              <SegelXi font={hanzi.className} emas className="mx-auto h-20 w-20 text-4xl" />
              <p className={`${hanzi.className} mt-8 text-5xl font-bold tracking-[0.3em] text-[#f3d27a]`}>谢谢</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.4em] opacity-80">Terima kasih</p>
              <p className="mx-auto mt-6 max-w-md text-sm font-light opacity-90">
                Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami mengucapkan terima kasih.
              </p>
              <p className={`${judul.className} mt-8 text-2xl`}>
                {pria} &amp; {wanita}
              </p>
              <a
                href="/"
                className="mt-12 inline-block text-[10px] uppercase tracking-[0.35em] opacity-60 transition hover:opacity-100"
              >
                Dibuat oleh Undangan Digital
              </a>
            </Reveal>
          </footer>
        </main>

        <NavLentera items={navItems} fontHanzi={hanzi.className} />
      </PintuXi>
    </div>
  );
}