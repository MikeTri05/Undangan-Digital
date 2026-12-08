type Acara = { nama: string; tanggal: string; lokasi: string; alamat: string };

export function linkKalender(a: Acara, judul: string) {
  const mulai = new Date(a.tanggal);
  const selesai = new Date(mulai.getTime() + 2 * 3_600_000);
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `${a.nama} ${judul}`,
    dates: `${f(mulai)}/${f(selesai)}`,
    location: `${a.lokasi}, ${a.alamat}`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}