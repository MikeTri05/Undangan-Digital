const TZ = "Asia/Jakarta";

function keDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatTanggal(iso: string) {
  const d = keDate(iso);
  if (!d) return "Tanggal belum ditentukan";
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(d);
}

export function formatJam(iso: string) {
  const d = keDate(iso);
  if (!d) return "";
  const jam = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TZ,
  }).format(d);
  return `${jam} WIB`;
}