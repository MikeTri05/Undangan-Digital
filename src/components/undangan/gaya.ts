export const GAYA = {
  terang: {
    label: "text-sm text-stone-700",
    input: "w-full rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm",
    aktif: "border-stone-900 bg-stone-900 text-stone-50",
    pasif: "border-stone-300 bg-white",
    pilihan: "rounded-xl",
    tombol: "rounded-full bg-stone-900 px-5 py-3 text-sm text-stone-50 hover:bg-stone-700 disabled:opacity-60",
    kotak: "rounded-2xl bg-white p-6 text-stone-600",
    item: "rounded-2xl border border-stone-200 bg-white p-4",
    nama: "text-sm font-semibold text-stone-800",
    pesan: "text-sm text-stone-600",
    redup: "text-sm text-stone-400",
    galat: "text-sm text-red-600",
  },
  gelap: {
    label: "text-[11px] uppercase tracking-[0.3em] text-[#d4af61]",
    input:
      "w-full border-0 border-b border-[#d4af61]/40 bg-transparent px-1 py-2 text-[#efe6d2] placeholder:text-[#efe6d2]/30 focus:border-[#f0d68c] focus:outline-none [&>option]:bg-[#15120e]",
    aktif: "border-[#d4af61] bg-[#d4af61] text-[#0f0d0a]",
    pasif: "border-[#d4af61]/40 text-[#efe6d2]/80",
    pilihan: "rounded-full",
    tombol:
      "rounded-full bg-[linear-gradient(90deg,#b8892d,#f5dc96,#b8892d)] bg-[length:200%_100%] px-5 py-3 text-xs font-medium uppercase tracking-[0.3em] text-[#0f0d0a] transition-[background-position] duration-700 hover:bg-right disabled:opacity-60",
    kotak: "border border-[#d4af61]/40 p-6 text-[#efe6d2]/90",
    item: "border border-[#d4af61]/20 bg-white/[0.03] p-4",
    nama: "text-sm font-medium text-[#d4af61]",
    pesan: "text-sm font-light text-[#efe6d2]/80",
    redup: "text-sm text-[#efe6d2]/40",
    galat: "text-sm text-red-400",
  },
  surat: {
    label: "text-[11px] uppercase tracking-[0.3em] text-[#7d8f69]",
    input:
      "w-full border-0 border-b border-dashed border-[#c9b9a3] bg-transparent px-1 py-2 text-[#4a4036] placeholder:text-[#4a4036]/40 focus:border-solid focus:border-[#7d8f69] focus:outline-none",
    aktif: "border-[#c99a92] bg-[#c99a92] text-white",
    pasif: "border-[#c9b9a3] text-[#4a4036]/80",
    pilihan: "rounded-full",
    tombol:
      "rounded-full bg-[#c99a92] px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow transition hover:bg-[#b3837b] disabled:opacity-60",
    kotak: "-rotate-1 bg-[#fff6c9] p-6 text-[#4a4036] shadow-md",
    item: "bg-[#fff6c9] p-4 shadow-[0_6px_14px_-6px_rgba(74,64,54,0.35)] odd:-rotate-1 even:rotate-1",
    nama: "text-sm font-semibold text-[#9e3f37]",
    pesan: "text-sm text-[#4a4036]/85",
    redup: "text-sm text-[#4a4036]/40",
    galat: "text-sm text-red-600",
  },
};