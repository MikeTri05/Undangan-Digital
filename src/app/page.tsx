import Link from "next/link";
import { daftarTemplate } from "@/templates";

const WA = process.env.NEXT_PUBLIC_WA_ADMIN ?? "";

function linkPesan(namaTemplate: string) {
  const pesan = `Halo, saya mau pesan undangan digital dengan template "${namaTemplate}".`;
  return `https://wa.me/${WA}?text=${encodeURIComponent(pesan)}`;
}

const paket = [
  { nama: "Basic", harga: "Rp49.000", fitur: ["1 template pilihan", "RSVP & buku ucapan", "Aktif 3 bulan"] },
  { nama: "Premium", harga: "Rp99.000", fitur: ["Galeri foto", "Link nama tamu tanpa batas", "Aktif 6 bulan"] },
];

const caraPesan = [
  "Lihat demo dan pilih template favoritmu.",
  "Klik \"Pilih template ini\", lalu kirim data acara dan foto lewat WhatsApp.",
  "Kami siapkan undanganmu dan kirimkan link-nya, siap dibagikan.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-800">
      {/* Hero */}
      <section className="bg-stone-900 px-6 py-24 text-center text-stone-50">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Undangan Digital</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
          Undangan pernikahan yang cantik, praktis, dan mudah dibagikan
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-stone-300">
          Lengkap dengan RSVP, buku ucapan, amplop digital, dan nama tamu di setiap link.
        </p>
        <a
          href="#template"
          className="mt-8 inline-block rounded-full bg-amber-300 px-6 py-3 font-medium text-stone-900 hover:bg-amber-200"
        >
          Lihat template
        </a>
      </section>

      {/* Template */}
      <section id="template" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-center text-3xl font-semibold">Pilih Template</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {daftarTemplate.map((t) => (
            <div key={t.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
              <div className="flex aspect-[4/3] items-center justify-center bg-stone-900 text-2xl text-stone-50">
                {t.nama}
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{t.nama}</h3>
                <p className="mt-1 text-sm text-stone-500">{t.deskripsi}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link
                    href={`/u/${t.demoSlug}?to=Tamu Undangan`}
                    target="_blank"
                    className="rounded-full border border-stone-300 px-4 py-2 text-center text-sm hover:bg-stone-100"
                  >
                    Lihat demo
                  </Link>
                  <a
                    href={linkPesan(t.nama)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-stone-900 px-4 py-2 text-center text-sm text-stone-50 hover:bg-stone-700"
                  >
                    Pilih template ini
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cara pesan */}
      <section className="bg-white px-6 py-20">
        <h2 className="text-center text-3xl font-semibold">Cara Pesan</h2>
        <ol className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-3">
          {caraPesan.map((langkah, i) => (
            <li key={i} className="rounded-2xl border border-stone-200 p-5">
              <p className="text-2xl font-semibold text-amber-500">{i + 1}</p>
              <p className="mt-2 text-sm text-stone-600">{langkah}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Paket */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center text-3xl font-semibold">Harga</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {paket.map((p) => (
            <div key={p.nama} className="rounded-2xl border border-stone-200 bg-white p-6">
              <h3 className="font-semibold">{p.nama}</h3>
              <p className="mt-2 text-3xl font-semibold">{p.harga}</p>
              <ul className="mt-4 grid gap-2 text-sm text-stone-600">
                {p.fitur.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-stone-900 px-6 py-8 text-center text-sm text-stone-400">
        © 2026 Undangan Digital
      </footer>
    </main>
  );
}