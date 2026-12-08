"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Baris = { kode: string; nama_tamu: string; waktu: string | null };
type HasilRpc = { hasil: string; nama_tamu: string | null; waktu: string | null };
type Hasil = { jenis: "berhasil" | "sudah" | "gagal"; teks: string } | null;

const kunciPin = (slug: string) => `pin-checkin-${slug}`;

function jam(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
}

const WARNA_HASIL = {
  berhasil: "bg-green-600 text-white",
  sudah: "bg-amber-400 text-stone-900",
  gagal: "bg-red-600 text-white",
};

export default function Scanner({ slug }: { slug: string }) {
  const [pin, setPin] = useState("");
  const [masuk, setMasuk] = useState(false);
  const [errorPin, setErrorPin] = useState("");
  const [daftar, setDaftar] = useState<Baris[]>([]);
  const [hasil, setHasil] = useState<Hasil>(null);
  const [kamera, setKamera] = useState(false);
  const [cari, setCari] = useState("");
  const pinRef = useRef("");
  const terkunci = useRef(false);

  const muat = useCallback(
    async (p: string) => {
      const { data, error } = await createClient().rpc("daftar_checkin", { p_slug: slug, p_pin: p });
      if (error) return false;
      setDaftar((data as Baris[]) ?? []);
      return true;
    },
    [slug]
  );

  // Masuk otomatis kalau PIN pernah dimasukkan di tab ini
  useEffect(() => {
    let tersimpan: string | null = null;
    try {
      tersimpan = sessionStorage.getItem(kunciPin(slug));
    } catch {
      // sessionStorage tidak tersedia
    }
    if (!tersimpan) return;
    const p = tersimpan;
    void muat(p).then((ok) => {
      if (ok) {
        pinRef.current = p;
        setPin(p);
        setMasuk(true);
      }
    });
  }, [slug, muat]);

  async function masukPin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorPin("");
    if (await muat(pin)) {
      pinRef.current = pin;
      setMasuk(true);
      try {
        sessionStorage.setItem(kunciPin(slug), pin);
      } catch {
        // abaikan
      }
    } else {
      setErrorPin("PIN salah.");
    }
  }

  const checkin = useCallback(
    async (kode: string) => {
      const { data, error } = await createClient().rpc("checkin_tamu", {
        p_slug: slug,
        p_pin: pinRef.current,
        p_kode: kode,
      });
      const r = (data as HasilRpc[] | null)?.[0];

      if (error || !r) setHasil({ jenis: "gagal", teks: "Gagal memproses, coba lagi." });
      else if (r.hasil === "berhasil") setHasil({ jenis: "berhasil", teks: `Selamat datang, ${r.nama_tamu}!` });
      else if (r.hasil === "sudah")
        setHasil({ jenis: "sudah", teks: `${r.nama_tamu} sudah check-in pukul ${jam(r.waktu)}.` });
      else setHasil({ jenis: "gagal", teks: `Kode ${kode.toUpperCase()} tidak terdaftar.` });

      void muat(pinRef.current);
    },
    [slug, muat]
  );

  // Kamera
  useEffect(() => {
    if (!kamera) return;
    let berhenti = false;
    let scanner: { stop: () => Promise<void> } | null = null;

    (async () => {
      const { Html5Qrcode } = await import("html5-qrcode");
      if (berhenti) return;
      const s = new Html5Qrcode("pembaca-qr");
      scanner = s;
      try {
        await s.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: 240 },
          (teks) => {
            if (terkunci.current) return;
            terkunci.current = true;
            void checkin(teks.trim()).finally(() => {
              setTimeout(() => {
                terkunci.current = false;
              }, 2500);
            });
          },
          () => {}
        );
        if (berhenti) await s.stop();
      } catch {
        setHasil({
          jenis: "gagal",
          teks: "Kamera tidak bisa dibuka. Izinkan akses kamera, atau gunakan pencarian nama di bawah.",
        });
        setKamera(false);
      }
    })();

    return () => {
      berhenti = true;
      scanner?.stop().catch(() => {});
    };
  }, [kamera, checkin]);

  // ---------- tampilan ----------
  if (!masuk) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-100 px-6 text-stone-800">
        <form onSubmit={masukPin} className="grid w-full max-w-xs gap-4 rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold">Check-in Tamu</h1>
          <p className="text-sm text-stone-500">Masukkan PIN dari pemilik acara.</p>
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
            inputMode="numeric"
            placeholder="PIN"
            className="rounded-xl border border-stone-300 px-4 py-3 text-center text-xl tracking-[0.4em]"
          />
          <button type="submit" className="rounded-full bg-stone-900 py-3 text-stone-50">
            Masuk
          </button>
          {errorPin && <p className="text-center text-sm text-red-600">{errorPin}</p>}
        </form>
      </main>
    );
  }

  const sudah = daftar.filter((d) => d.waktu).length;
  const q = cari.trim().toLowerCase();
  const hasilCari = q ? daftar.filter((d) => d.nama_tamu.toLowerCase().includes(q) || d.kode.toLowerCase() === q) : [];

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-6 text-stone-800">
      <div className="mx-auto grid max-w-md gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Check-in Tamu</h1>
          <p className="text-sm text-stone-500">
            <span className="text-xl font-semibold text-stone-900">{sudah}</span> / {daftar.length} hadir
          </p>
        </div>

        {hasil && (
          <div className={`rounded-2xl px-5 py-4 text-center text-lg font-medium ${WARNA_HASIL[hasil.jenis]}`}>
            {hasil.teks}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl bg-black">
          <div id="pembaca-qr" className={kamera ? "" : "hidden"} />
          {!kamera && (
            <div className="flex aspect-square items-center justify-center text-sm text-stone-400">Kamera mati</div>
          )}
        </div>

        <button
          onClick={() => setKamera((k) => !k)}
          className={`rounded-full py-3 font-medium ${kamera ? "bg-stone-300 text-stone-800" : "bg-stone-900 text-stone-50"}`}
        >
          {kamera ? "Matikan kamera" : "Nyalakan kamera & pindai QR"}
        </button>

        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm font-medium">Tamu lupa QR? Cari nama atau kode</p>
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Ketik nama tamu..."
            className="mt-2 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
          />
          <div className="mt-3 grid gap-2">
            {hasilCari.slice(0, 8).map((d) => (
              <div
                key={d.kode}
                className="flex items-center justify-between rounded-xl border border-stone-200 px-3 py-2"
              >
                <div>
                  <p className="text-sm">{d.nama_tamu}</p>
                  <p className="font-mono text-xs text-stone-400">{d.kode}</p>
                </div>
                {d.waktu ? (
                  <span className="text-xs text-green-700">✓ {jam(d.waktu)}</span>
                ) : (
                  <button
                    onClick={() => checkin(d.kode)}
                    className="rounded-full bg-stone-900 px-3 py-1 text-xs text-stone-50"
                  >
                    Check-in
                  </button>
                )}
              </div>
            ))}
            {q && hasilCari.length === 0 && <p className="text-sm text-stone-400">Tidak ditemukan.</p>}
          </div>
        </div>
      </div>
    </main>
  );
}