import type { InvitationContent } from "./invitation-schema";

export function kontenAwal(): InvitationContent {
  return {
    mempelai_pria: { nama: "", panggilan: "", orang_tua: "" },
    mempelai_wanita: { nama: "", panggilan: "", orang_tua: "" },
    kutipan: "",
    acara: [{ nama: "Akad Nikah", tanggal: "", lokasi: "", alamat: "", maps_url: "" }],
    galeri: [],
    amplop: [],
    kisah: [],
    turut_mengundang: [],
    qr_checkin: false,
  };
}