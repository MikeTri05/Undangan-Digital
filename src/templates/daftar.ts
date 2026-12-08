export type TemplateInfo = {
  id: string;
  nama: string;
  deskripsi: string;
  demoSlug: string;
};

export const daftarTemplate: TemplateInfo[] = [
  {
    id: "elegan",
    nama: "Elegan Klasik",
    deskripsi: "Nuansa gelap dan emas dengan huruf serif klasik.",
    demoSlug: "demo-rizky-ayu",
  },
  {
    id: "floral",
    nama: "Surat & Scrapbook",
    deskripsi: "Dibuka dari amplop bersegel, dengan foto polaroid, kalender, dan kartu balasan.",
    demoSlug: "demo-floral",
  },
  {
    id: "story",
    nama: "Story Mode",
    deskripsi: "Seperti Instagram Story: ketuk untuk lanjut, stiker polling, countdown, dan link.",
    demoSlug: "demo-story",
  },
  {
    id: "nias",
    nama: "Adat Nias",
    deskripsi: "Hitam, emas foil, dan beludru merah dengan mahkota Ni'ohulayo dan motif Nias bermakna.",
    demoSlug: "demo-nias",
  },  
];