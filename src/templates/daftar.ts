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
    demoSlug: "demo-elegan-klasik",
  },
  {
    id: "floral",
    nama: "Surat & Scrapbook",
    deskripsi: "Dibuka dari amplop bersegel, dengan foto polaroid, kalender, dan kartu balasan.",
    demoSlug: "demo-floral",
  },
  {
    id: "nias",
    nama: "Nias",
    deskripsi: "Hitam, emas foil, dan beludru merah dengan mahkota Ni'ohulayo dan motif Nias bermakna.",
    demoSlug: "demo-nias",
  },
  {
    id: "chindo",
    nama: "Tionghoa · 囍",
    deskripsi: "Merah, emas, dan krem: pintu istana 喜 yang terbuka, lentera, dan angpao digital.",
    demoSlug: "demo-tionghoa",
  },  
  {
    id: "story",
    nama: "Story",
    deskripsi: "Seperti Instagram Story: ketuk untuk lanjut, stiker polling, countdown, dan link.",
    demoSlug: "demo-story",
  },
];