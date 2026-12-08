import type { InvitationContent } from "@/lib/invitation-schema";
import type { Ucapan } from "@/components/undangan/wishes";

export type KartuMasuk = { nama: string; kode: string; qrSvg: string };

export type TemplateProps = {
  slug: string;
  content: InvitationContent;
  tamu?: string;
  ucapan: Ucapan[];
  kartu?: KartuMasuk;
};