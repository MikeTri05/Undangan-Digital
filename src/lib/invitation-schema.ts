import { z } from "zod";

const mempelaiSchema = z.object({
  nama: z.string(),
  panggilan: z.string(),
  orang_tua: z.string(),
  nama_tionghoa: z.string().optional(),
  shio: z.string().optional(),  
});

const acaraSchema = z.object({
  nama: z.string(),
  tanggal: z.string(),
  lokasi: z.string(),
  alamat: z.string(),
  maps_url: z.string().url().optional(),
});

const rekeningSchema = z.object({
  bank: z.string(),
  nomor: z.string(),
  atas_nama: z.string(),
});

const kisahSchema = z.object({
  judul: z.string(),
  tanggal: z.string().optional(), // teks bebas, contoh "Juni 2019"
  cerita: z.string(),
  foto: z.string().url().optional(),
});

const liveSchema = z.object({
  platform: z.string(),
  url: z.string().url(),
  keterangan: z.string().optional(),
});

const kadoSchema = z.object({
  penerima: z.string(),
  alamat: z.string(),
  no_hp: z.string().optional(),
});

const dressSchema = z.object({
  keterangan: z.string(),
  warna: z.array(z.string()).default([]),
});

export const contentSchema = z.object({
  mempelai_pria: mempelaiSchema,
  mempelai_wanita: mempelaiSchema,
  kutipan: z.string().optional(),
  acara: z.array(acaraSchema).min(1),
  foto_sampul: z.string().url().optional(),
  galeri: z.array(z.string().url()).default([]),
  amplop: z.array(rekeningSchema).default([]),
  musik: z.string().url().optional(),
  kisah: z.array(kisahSchema).default([]),
  live_streaming: liveSchema.optional(),
  alamat_kado: kadoSchema.optional(),
  dress_code: dressSchema.optional(),
  turut_mengundang: z.array(z.string()).default([]),
  qr_checkin: z.boolean().default(false),
});

export type InvitationContent = z.infer<typeof contentSchema>;