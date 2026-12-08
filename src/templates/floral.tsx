import type { CSSProperties } from "react";
import type { TemplateProps } from "./types";
import { formatTanggal, formatJam } from "@/lib/format";
import { linkKalender } from "@/lib/kalender";
import CopyButton from "@/components/undangan/copy-button";
import RsvpForm from "@/components/undangan/rsvp-form";
import Wishes from "@/components/undangan/wishes";
import Reveal from "@/components/undangan/reveal";
import AmplopPembuka from "@/components/undangan/amplop-pembuka";
import GaleriPolaroid from "@/components/undangan/galeri-polaroid";
import MenuSurat from "@/components/undangan/menu-surat";
import SisaHari from "@/components/undangan/sisa-hari";
import { BungaSudut } from "./ornamen-floral";
import { tangan, script, serif, sans } from "./font-surat";
import { JudulTangan, Polaroid, Selotip, KalenderBulan, bagianTanggal } from "./scrapbook-bagian";

const tema = {
  "--u-aksen": "#7d8f69",
  "--u-aksen-terang": "#5f7150",
  "--u-latar": "#fffdf8",
  "--u-teks": "#4a4036",
  "--u-tombol-teks": "#ffffff",
} as CSSProperties;

const SAGE = "text-[#7d8f69]";
const ROSE = "text-[#c99a92]";
const kertas = "bg-[#fffdf8] shadow-[0_16px_40px_-22px_rgba(74,64,54,0.55)]";
const bergaris = "bg-[#fffdf8] bg-[repeating-linear-gradient(transparent,transparent_27px,#e8dfd2_28px)]";
const tombol =
  "inline-block rounded-full bg-[#7d8f69] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-sm transition hover:bg-[#5f7150]";
const tombolGaris =
  "inline-block rounded-full border border-[#7d8f69] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#5f7150] transition hover:bg-[#7d8f69] hover:text-white";

export default function Floral({ slug, content: c, tamu, ucapan, kartu: kartuMasuk }: TemplateProps) {
  const pertama = c.acara[0];
  const pria = c.mempelai_pria.panggilan;
  const wanita = c.mempelai_wanita.panggilan;
  const judulAcara = `${pria} & ${wanita}`;
  const adaAmplop = c.amplop.length > 0 || !!c.alamat_kado;

  const menu = [
    { id: "mempelai", label: "Kami Berdua" },
    { id: "tanggal", label: "Hari Bahagia" },
    ...(c.kisah.length > 0 ? [{ id: "kisah", label: "Kisah Kami" }] : []),
    { id: "acara", label: "Acara" },
    ...(c.galeri.length > 0 ? [{ id: "galeri", label: "Album Foto" }] : []),
    { id: "rsvp", label: "Kartu Balasan" },
    ...(kartuMasuk ? [{ id: "qr", label: "Tiket Masuk" }] : []),
    ...(adaAmplop ? [{ id: "amplop", label: "Tanda Kasih" }] : []),
    { id: "ucapan", label: "Pesan & Doa" },
  ];

  return (
    <div style={tema}>
      <AmplopPembuka
        pria={pria}
        wanita={wanita}
        tamu={tamu}
        musik={c.musik}
        fontScript={script.className}
        fontTangan={tangan.className}
      >
        <main
          className={`${sans.className} min-h-screen overflow-x-hidden bg-[#f6efe3] bg-[radial-gradient(#e2d6c3_1px,transparent_1px)] text-[#4a4036] [background-size:18px_18px]`}
        >
          {/* Surat pembuka */}
          <section className="px-5 pb-16 pt-36">
            <Reveal className={`relative mx-auto max-w-lg px-6 pb-12 pt-10 text-center ${kertas}`}>
              <BungaSudut className="absolute -left-6 -top-6 h-24 w-24" />
              <BungaSudut className="absolute -bottom-6 -right-6 h-24 w-24 -scale-100" />
              {c.foto_sampul && (
                <Polaroid
                  src={c.foto_sampul}
                  miring={-3}
                  caption={`${pria} & ${wanita}`}
                  className="mx-auto -mt-32 mb-8 w-56"
                />
              )}
              <p className={`${tangan.className} text-3xl ${SAGE}`}>Dengan penuh sukacita,</p>
              <p className="mx-auto mt-2 max-w-xs text-sm font-light leading-relaxed">
                kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari pernikahan kami
              </p>
              <h1 className={`${script.className} mt-5 px-2 text-6xl leading-normal ${ROSE}`}>
                {pria} &amp; {wanita}
              </h1>
              <p className={`${serif.className} mt-1 tracking-wide`}>{formatTanggal(pertama.tanggal)}</p>
            </Reveal>
          </section>

          {/* Kutipan: catatan yang disematkan */}
          {c.kutipan && (
            <section className="px-6 py-10">
              <Reveal className={`relative mx-auto max-w-md rotate-1 px-8 pb-6 pt-8 ${bergaris} shadow-md`}>
                <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#c0574d] shadow" />
                <p className={`${tangan.className} text-2xl leading-[28px]`}>{c.kutipan}</p>
              </Reveal>
            </section>
          )}

          {/* Mempelai: kartu nama */}
          <section id="mempelai" className="scroll-mt-20 px-6 py-16">
            <Reveal>
              <JudulTangan kecil="Yang Berbahagia" teks="Kami Berdua" />
            </Reveal>
            <div className="mx-auto mt-12 grid max-w-3xl gap-10 sm:grid-cols-2">
              {[
                { m: c.mempelai_pria, miring: -2 },
                { m: c.mempelai_wanita, miring: 2 },
              ].map(({ m, miring }, i) => (
                <Reveal key={m.nama} tunda={i * 200}>
                  <div className={`relative px-8 pb-8 pt-10 text-center ${kertas}`} style={{ rotate: `${miring}deg` }}>
                    <Selotip className="-top-3 left-6 -rotate-12" />
                    <Selotip className="-top-3 right-6 rotate-12" />
                    <p className={`${script.className} px-2 text-5xl leading-normal ${ROSE}`}>{m.panggilan}</p>
                    <p className={`${serif.className} mt-2 text-lg`}>{m.nama}</p>
                    <p className="mt-2 text-sm font-light leading-relaxed opacity-70">{m.orang_tua}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Tanggal: kalender */}
          <section id="tanggal" className="scroll-mt-20 px-6 py-16 text-center">
            <Reveal>
              <JudulTangan kecil="Catat Tanggalnya" teks="Hari Bahagia" />
            </Reveal>
            <Reveal className="mt-10">
              <KalenderBulan tanggal={pertama.tanggal} />
            </Reveal>
            <SisaHari tanggal={pertama.tanggal} className={`${tangan.className} mt-6 text-3xl text-[#c0574d]`} />
          </section>

          {/* Kisah: halaman jurnal */}
          {c.kisah.length > 0 && (
            <section id="kisah" className="scroll-mt-20 px-6 py-16">
              <Reveal>
                <JudulTangan kecil="Perjalanan Kami" teks="Kisah Kami" />
              </Reveal>
              <div className="mx-auto mt-14 grid max-w-3xl gap-14">
                {c.kisah.map((k, i) => (
                  <Reveal
                    key={i}
                    className={`flex flex-col items-center gap-8 sm:flex-row ${i % 2 ? "sm:flex-row-reverse" : ""}`}
                  >
                    {k.foto && (
                      <Polaroid src={k.foto} miring={i % 2 ? 3 : -3} caption={k.tanggal} className="w-56 shrink-0" />
                    )}
                    <div className={`relative w-full flex-1 px-6 pb-5 pt-6 shadow-sm ${bergaris}`}>
                      {!k.foto && k.tanggal && <p className={`${tangan.className} text-xl ${SAGE}`}>{k.tanggal}</p>}
                      <h3 className={`${tangan.className} text-3xl leading-[28px]`}>{k.judul}</h3>
                      <p className="mt-2 whitespace-pre-line text-sm font-light leading-7">{k.cerita}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Acara: tiket */}
          <section id="acara" className="scroll-mt-20 px-5 py-16">
            <Reveal>
              <JudulTangan kecil="Jangan Sampai Terlewat" teks="Acara" />
            </Reveal>
            <div className="mx-auto mt-12 grid max-w-2xl gap-8">
              {c.acara.map((a, i) => {
                const t = bagianTanggal(a.tanggal);
                return (
                  <Reveal key={a.nama + a.tanggal} tunda={i * 150}>
                    <div className="relative flex overflow-hidden rounded-2xl bg-[#fffdf8] shadow-[0_16px_40px_-22px_rgba(74,64,54,0.55)]">
                      <div className="flex w-24 shrink-0 flex-col items-center justify-center bg-[#7d8f69] px-2 py-6 text-white sm:w-28">
                        <p className="text-[10px] uppercase tracking-[0.3em] opacity-80">{t.bulan}</p>
                        <p className={`${serif.className} text-5xl leading-none`}>{t.tgl}</p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] opacity-80">{t.tahun}</p>
                      </div>
                      <span className="absolute -top-3 left-24 h-6 w-6 -translate-x-1/2 rounded-full bg-[#f6efe3] sm:left-28" />
                      <span className="absolute -bottom-3 left-24 h-6 w-6 -translate-x-1/2 rounded-full bg-[#f6efe3] sm:left-28" />
                      <div className="flex-1 border-l-2 border-dashed border-[#d9cfc0] p-5 sm:p-6">
                        <h3 className={`${tangan.className} text-3xl ${ROSE}`}>{a.nama}</h3>
                        <p className="text-sm font-semibold">
                          {t.hari}, {formatJam(a.tanggal)}
                        </p>
                        <p className={`${serif.className} mt-3`}>{a.lokasi}</p>
                        <p className="text-sm font-light opacity-70">{a.alamat}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {a.maps_url && (
                            <a href={a.maps_url} target="_blank" rel="noopener noreferrer" className={tombol}>
                              Peta
                            </a>
                          )}
                          <a
                            href={linkKalender(a, judulAcara)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={tombolGaris}
                          >
                            Simpan Tanggal
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {c.dress_code && (
              <Reveal className="mx-auto mt-12 max-w-md text-center">
                <p className={`${tangan.className} text-3xl`}>Dress code</p>
                {c.dress_code.keterangan && <p className="mt-1 text-sm">{c.dress_code.keterangan}</p>}
                {c.dress_code.warna.length > 0 && (
                  <div className="mt-5 flex justify-center gap-4">
                    {c.dress_code.warna.map((w, i) => (
                      <span
                        key={i}
                        className="h-14 w-12 border-4 border-white shadow-md"
                        style={{ backgroundColor: w, rotate: `${i % 2 ? 4 : -4}deg` }}
                      />
                    ))}
                  </div>
                )}
              </Reveal>
            )}
          </section>

          {/* Live streaming: kartu pos */}
          {c.live_streaming && (
            <section className="px-5 py-10">
              <Reveal className={`relative mx-auto flex max-w-lg gap-5 p-6 ${kertas}`}>
                <div className="flex-1">
                  <p className={`${tangan.className} text-3xl`}>Tidak dapat hadir?</p>
                  <p className="mt-2 text-sm font-light leading-relaxed opacity-75">
                    {c.live_streaming.keterangan ??
                      `Saksikan momen bahagia kami melalui ${c.live_streaming.platform}.`}
                  </p>
                  <a
                    href={c.live_streaming.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tombol} mt-5`}
                  >
                    Tonton di {c.live_streaming.platform}
                  </a>
                </div>
                <div className="h-20 w-16 shrink-0 rotate-6 border-[3px] border-dotted border-[#c99a92] p-1">
                  <div className="flex h-full w-full items-center justify-center bg-[#f3e3dc] text-2xl text-[#c0574d]">
                    ▶
                  </div>
                </div>
              </Reveal>
            </section>
          )}

          {/* Galeri: polaroid */}
          {c.galeri.length > 0 && (
            <section id="galeri" className="scroll-mt-20 py-16">
              <Reveal className="px-6">
                <JudulTangan kecil="Kenangan Kami" teks="Album Foto" />
              </Reveal>
              <div className="mt-14">
                <GaleriPolaroid foto={c.galeri} />
              </div>
            </section>
          )}

          {/* RSVP: kartu balasan */}
          <section id="rsvp" className="scroll-mt-20 px-5 py-16">
            <Reveal className={`relative mx-auto max-w-lg px-6 pb-10 pt-8 sm:px-10 ${kertas}`}>
              <div className="absolute right-5 top-5 rotate-6 border-[3px] border-dotted border-[#c99a92] p-1">
                <div className="flex h-14 w-12 items-center justify-center bg-[#f3e3dc] text-xl text-[#c0574d]">♥</div>
              </div>
              <p className={`text-[11px] uppercase tracking-[0.35em] ${SAGE}`}>RSVP</p>
              <h2 className={`${tangan.className} text-5xl`}>Kartu Balasan</h2>
              <p className="mt-2 max-w-[75%] text-sm font-light leading-relaxed opacity-70">
                Mohon kabari kami apakah Bapak/Ibu/Saudara/i dapat hadir.
              </p>
              <RsvpForm slug={slug} tamu={tamu} varian="surat" />
            </Reveal>
          </section>

          {/* Tiket masuk (QR) */}
          {kartuMasuk && (
            <section id="qr" className="scroll-mt-20 px-5 py-16 text-center">
              <Reveal>
                <JudulTangan kecil="Tunjukkan di Lokasi" teks="Tiket Masuk" />
                <div className="mx-auto mt-10 w-64 overflow-hidden rounded-2xl bg-[#fffdf8] shadow-[0_16px_40px_-22px_rgba(74,64,54,0.55)]">
                  <div className="bg-[#7d8f69] py-3 text-[11px] uppercase tracking-[0.35em] text-white">Admit One</div>
                  <div className="p-5">
                    <div
                      className="[&>svg]:h-auto [&>svg]:w-full"
                      dangerouslySetInnerHTML={{ __html: kartuMasuk.qrSvg }}
                    />
                    <div className="my-4 border-t-2 border-dashed border-[#d9cfc0]" />
                    <p className={`${tangan.className} text-3xl`}>{kartuMasuk.nama}</p>
                    <p className="text-xs tracking-[0.4em] opacity-60">{kartuMasuk.kode}</p>
                  </div>
                </div>
                <p className="mt-6 text-xs opacity-50">Tips: screenshot tiket ini agar mudah ditunjukkan.</p>
              </Reveal>
            </section>
          )}

          {/* Amplop digital & kado */}
          {adaAmplop && (
            <section id="amplop" className="scroll-mt-20 px-5 py-16 text-center">
              <Reveal>
                <JudulTangan kecil="Tanda Kasih" teks="Amplop Digital" />
                <p className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed opacity-75">
                  Doa restu Anda adalah karunia terindah bagi kami. Jika ingin memberi tanda kasih, dapat melalui:
                </p>
              </Reveal>
              <div className="mx-auto mt-10 grid max-w-md gap-6">
                {c.amplop.map((r, i) => (
                  <Reveal key={r.nomor} tunda={i * 150}>
                    <div className="relative overflow-hidden rounded-md bg-[#efe1cc] px-6 pb-6 pt-16 text-left shadow-md">
                      <svg
                        viewBox="0 0 300 60"
                        preserveAspectRatio="none"
                        className="absolute inset-x-0 top-0 h-14 w-full"
                        aria-hidden="true"
                      >
                        <path d="M0 0 H300 L150 60 Z" fill="#e2cfb3" />
                      </svg>
                      <span className="absolute left-1/2 top-11 h-7 w-7 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#d47a70,#9e3f37)] shadow" />
                      <p className={`text-xs uppercase tracking-[0.3em] ${SAGE}`}>{r.bank}</p>
                      <p className={`${serif.className} mt-2 text-2xl tracking-wider`}>{r.nomor}</p>
                      <p className="text-sm opacity-70">a.n. {r.atas_nama}</p>
                      <CopyButton teks={r.nomor} gelap />
                    </div>
                  </Reveal>
                ))}

                {c.alamat_kado && (
                  <Reveal tunda={c.amplop.length * 150}>
                    <div className="relative bg-white p-6 pl-14 text-left shadow-md">
                      <span className="absolute left-5 top-6 h-4 w-4 rounded-full border-2 border-[#d9cfc0]" />
                      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#9e3f37]">Kirim kado ke</p>
                      <p className={`${tangan.className} mt-1 text-3xl`}>{c.alamat_kado.penerima}</p>
                      {c.alamat_kado.no_hp && <p className="text-sm opacity-60">{c.alamat_kado.no_hp}</p>}
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed opacity-80">
                        {c.alamat_kado.alamat}
                      </p>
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

          {/* Ucapan: sticky notes */}
          <section id="ucapan" className="scroll-mt-20 px-5 py-16 text-center">
            <Reveal>
              <JudulTangan kecil="Tinggalkan Jejak" teks="Pesan & Doa" />
              <Wishes slug={slug} tamu={tamu} awal={ucapan} varian="surat" />
            </Reveal>
          </section>

          {/* Turut mengundang */}
          {c.turut_mengundang.length > 0 && (
            <section className="px-5 py-12">
              <Reveal className={`mx-auto max-w-md px-8 pb-6 pt-6 text-center shadow-sm ${bergaris}`}>
                <p className={`${tangan.className} text-3xl leading-[28px]`}>Turut mengundang</p>
                <ul className="mt-1">
                  {c.turut_mengundang.map((n, i) => (
                    <li key={i} className="text-sm leading-7">
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          )}

          {/* Penutup */}
          <footer className="px-6 pb-28 pt-16 text-center">
            <Reveal>
              <p className={`${tangan.className} text-3xl`}>Sampai jumpa di hari bahagia kami!</p>
              <p className={`${script.className} mt-3 px-2 text-5xl leading-normal ${ROSE}`}>
                {pria} &amp; {wanita}
              </p>
              <p className="mt-2 text-[#c0574d]">♥</p>
              <a
                href="/"
                className="mt-12 inline-block text-[10px] uppercase tracking-[0.3em] opacity-40 transition hover:opacity-80"
              >
                Dibuat oleh Undangan Digital
              </a>
            </Reveal>
          </footer>
        </main>

        <MenuSurat items={menu} fontTangan={tangan.className} />
      </AmplopPembuka>
    </div>
  );
}