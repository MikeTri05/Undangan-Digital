import { Cormorant_Garamond } from "next/font/google";
import type { TemplateProps } from "./types";
import { formatTanggal, formatJam } from "@/lib/format";
import Countdown from "@/components/undangan/countdown";
import CopyButton from "@/components/undangan/copy-button";
import RsvpForm from "@/components/undangan/rsvp-form";
import Wishes from "@/components/undangan/wishes";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"] });

export default function Elegan({ slug, content: c, tamu, ucapan }: TemplateProps) {
  const pertama = c.acara[0];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-800">
      {/* Sampul */}
      <section
        className="flex min-h-screen flex-col items-center justify-center bg-stone-900 bg-cover bg-center px-6 text-center text-stone-50"
        style={
          c.foto_sampul
            ? {
                backgroundImage: `linear-gradient(rgba(28,25,23,.6), rgba(28,25,23,.6)), url(${c.foto_sampul})`,
              }
            : undefined
        }
      >
        <p className="text-sm uppercase tracking-[0.3em] text-stone-300">The Wedding of</p>
        <h1 className={`${serif.className} mt-4 text-5xl sm:text-6xl`}>
          {c.mempelai_pria.panggilan} <span className="text-amber-300">&amp;</span>{" "}
          {c.mempelai_wanita.panggilan}
        </h1>
        <p className="mt-4 text-stone-300">{formatTanggal(pertama.tanggal)}</p>

        <Countdown tanggal={pertama.tanggal} />

        {tamu && (
          <div className="mt-12">
            <p className="text-sm text-stone-400">Kepada Yth. Bapak/Ibu/Saudara/i</p>
            <p className={`${serif.className} mt-1 text-2xl`}>{tamu}</p>
          </div>
        )}
      </section>

      {/* Kutipan */}
      {c.kutipan && (
        <section className="mx-auto max-w-xl px-6 py-16 text-center">
          <p className={`${serif.className} text-xl italic leading-relaxed text-stone-600`}>
            {c.kutipan}
          </p>
        </section>
      )}

      {/* Mempelai */}
      <section className="mx-auto grid max-w-3xl gap-10 px-6 py-16 text-center sm:grid-cols-2">
        {[c.mempelai_pria, c.mempelai_wanita].map((m) => (
          <div key={m.nama}>
            <h2 className={`${serif.className} text-3xl`}>{m.nama}</h2>
            <p className="mt-2 text-sm text-stone-500">{m.orang_tua}</p>
          </div>
        ))}
      </section>

      {/* Acara */}
      <section className="bg-white px-6 py-16">
        <h2 className={`${serif.className} text-center text-4xl`}>Rangkaian Acara</h2>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
          {c.acara.map((a) => (
            <div key={a.nama + a.tanggal} className="rounded-2xl border border-stone-200 p-6 text-center">
              <h3 className={`${serif.className} text-2xl`}>{a.nama}</h3>
              <p className="mt-3 font-medium">{formatTanggal(a.tanggal)}</p>
              <p className="text-stone-500">{formatJam(a.tanggal)}</p>
              <p className="mt-4 font-medium">{a.lokasi}</p>
              <p className="text-sm text-stone-500">{a.alamat}</p>
              {a.maps_url && (
                <a
                  href={a.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-full bg-stone-900 px-5 py-2 text-sm text-stone-50 hover:bg-stone-700"
                >
                  Buka Google Maps
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Galeri */}
      {c.galeri.length > 0 && (
        <section className="px-6 py-16">
          <h2 className={`${serif.className} text-center text-4xl`}>Galeri</h2>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
            {c.galeri.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="aspect-square w-full rounded-xl object-cover" />
            ))}
          </div>
        </section>
      )}

      {/* RSVP */}
      <section className="px-6 py-16 text-center">
        <h2 className={`${serif.className} text-4xl`}>Konfirmasi Kehadiran</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-stone-500">
          Mohon konfirmasi kehadiran Anda agar kami dapat mempersiapkan acara dengan baik.
        </p>
        <RsvpForm slug={slug} tamu={tamu} />
      </section>

      {/* Amplop digital */}
      {c.amplop.length > 0 && (
        <section className="bg-white px-6 py-16 text-center">
          <h2 className={`${serif.className} text-4xl`}>Amplop Digital</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-stone-500">
            Doa restu Anda adalah karunia terindah bagi kami. Jika ingin memberi tanda kasih,
            dapat melalui:
          </p>
          <div className="mx-auto mt-8 grid max-w-md gap-4">
            {c.amplop.map((r) => (
              <div key={r.nomor} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
                <p className="text-sm uppercase tracking-widest text-stone-500">{r.bank}</p>
                <p className="mt-1 text-xl font-semibold tracking-wider">{r.nomor}</p>
                <p className="text-sm text-stone-500">a.n. {r.atas_nama}</p>
                <CopyButton teks={r.nomor} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Ucapan */}
      <section className="px-6 py-16 text-center">
        <h2 className={`${serif.className} text-4xl`}>Doa &amp; Ucapan</h2>
        <Wishes slug={slug} tamu={tamu} awal={ucapan} />
      </section>

      <footer className="bg-stone-900 px-6 py-10 text-center text-stone-300">
        <p className={`${serif.className} text-2xl text-stone-50`}>
          {c.mempelai_pria.panggilan} &amp; {c.mempelai_wanita.panggilan}
        </p>
        <p className="mt-2 text-xs">Terima kasih atas doa dan kehadiran Anda</p>
      </footer>
    </main>
  );
}