import { connection } from "next/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { contentSchema } from "@/lib/invitation-schema";
import { templates } from "@/templates";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string | string[] }>;
};

async function getInvitation(slug: string) {
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("invitations")
    .select("id, slug, template_id, content")
    .eq("slug", slug)
    .maybeSingle();

  if (error) console.error("Supabase error:", error);
  if (!data) return null;

  const parsed = contentSchema.safeParse(data.content);
  if (!parsed.success) {
    console.error("Content tidak valid:", parsed.error.issues);
    return null;
  }

  return {
    id: data.id as string,
    templateId: data.template_id as string,
    content: parsed.data,
  };
}

async function getUcapan(invitationId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("wishes")
    .select("id, nama, pesan")
    .eq("invitation_id", invitationId)
    .order("created_at", { ascending: false })
    .limit(50);
  return data ?? [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const inv = await getInvitation(slug);
  if (!inv) return { title: "Undangan tidak ditemukan" };

  const c = inv.content;
  const title = `Undangan Pernikahan ${c.mempelai_pria.panggilan} & ${c.mempelai_wanita.panggilan}`;
  return {
    title,
    description: "Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir.",
    openGraph: { title, images: c.foto_sampul ? [c.foto_sampul] : [] },
  };
}

export default async function UndanganPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { to } = await searchParams;

  const inv = await getInvitation(slug);
  if (!inv) notFound();

  const ucapan = await getUcapan(inv.id);
  const Template = templates[inv.templateId] ?? templates.elegan;
  const tamu = typeof to === "string" ? to.slice(0, 60) : undefined;

  return <Template slug={slug} content={inv.content} tamu={tamu} ucapan={ucapan} />;
}