import { z } from "zod";

const mempelaiSchema = z.object({
  nama: z.string(),
  panggilan: z.string(),
  orang_tua: z.string(),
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

export const contentSchema = z.object({
  mempelai_pria: mempelaiSchema,
  mempelai_wanita: mempelaiSchema,
  kutipan: z.string().optional(),
  acara: z.array(acaraSchema).min(1),
  foto_sampul: z.string().url().optional(),
  galeri: z.array(z.string().url()).default([]),
  amplop: z.array(rekeningSchema).default([]),
});

export type InvitationContent = z.infer<typeof contentSchema>;