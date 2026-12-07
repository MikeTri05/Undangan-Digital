import type { InvitationContent } from "@/lib/invitation-schema";

export type TemplateProps = {
  content: InvitationContent;
  tamu?: string;
};