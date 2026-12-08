export const DAFTAR_SHIO = [
  { id: "tikus", hanzi: "鼠", nama: "Tikus" },
  { id: "kerbau", hanzi: "牛", nama: "Kerbau" },
  { id: "macan", hanzi: "虎", nama: "Macan" },
  { id: "kelinci", hanzi: "兔", nama: "Kelinci" },
  { id: "naga", hanzi: "龙", nama: "Naga" },
  { id: "ular", hanzi: "蛇", nama: "Ular" },
  { id: "kuda", hanzi: "马", nama: "Kuda" },
  { id: "kambing", hanzi: "羊", nama: "Kambing" },
  { id: "monyet", hanzi: "猴", nama: "Monyet" },
  { id: "ayam", hanzi: "鸡", nama: "Ayam" },
  { id: "anjing", hanzi: "狗", nama: "Anjing" },
  { id: "babi", hanzi: "猪", nama: "Babi" },
] as const;

export function cariShio(id?: string) {
  return DAFTAR_SHIO.find((s) => s.id === id);
}