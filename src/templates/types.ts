import type { InvitationContent } from "@/lib/invitation-schema";
import type { Ucapan } from "@/components/undangan/wishes";

export type TemplateProps = {
  slug: string;
  content: InvitationContent;
  tamu?: string;
  ucapan: Ucapan[];
};