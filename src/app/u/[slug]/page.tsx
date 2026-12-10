import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { createPublicClient } from "@/lib/supabase/public";
import { contentSchema } from "@/lib/invitation-schema";
import { templates } from "@/templates";
import { ModeDemoProvider } from "@/components/undangan/mode-demo";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    to?: string | string[];
    k?: string | string[];
    pratinjau?: string | string[];
  }>;
};

type Baris = { id: string; template_id: string; content: unknown; demo?: boolean };

// ---------- data ----------
async function getInvitation(slug: string, pratinjau?: string) {
  const sb = createPublicClient();
  let baris: Baris | null = null;

  if (pratinjau && /^[0-9a-f-]{36}$/i.test(pratinjau)) {
    // Pratinjau admin (bisa draft), butuh ID rahasia undangan
    const { data } = await sb.rpc("pratinjau_undangan", { p_slug: slug, p_id: pratinjau });
    baris = (data as Baris[] | null)?.[0] ?? null;
  } else {
    // Tamu biasa: hanya undangan yang sudah terbit (diatur oleh RLS)
    const { data } = await sb
      .from("invitations")
      .select("id, template_id, content, demo")
      .eq("slug", slug)
      .maybeSingle();
    baris = data as Baris | null;
  }

  if (!baris) return null;

  const parsed = contentSchema.safeParse(baris.content);
  if (!parsed.success) {
    console.error("Content tidak valid:", parsed.error.issues);
    return null;
  }

  return { id: baris.id, templateId: baris.template_id, content: parsed.data, demo: baris.demo === true };
}

async function getUcapan(invitationId: string) {
  const { data } = await createPublicClient()
    .from("wishes")
    .select("id, nama, pesan")
    .eq("invitation_id", invitationId)
    .order("created_at", { ascending: false })
    .limit(50);
  return data ?? [];
}

async function getKartu(slug: string, kode: string) {
  const { data } = await createPublicClient().rpc("tamu_dari_kode", { p_slug: slug, p_kode: kode });
  const tamu = (data as { nama: string; kode: string }[] | null)?.[0];
  if (!tamu) return undefined;

  const qrSvg = await QRCode.toString(tamu.kode, {
    type: "svg",
    margin: 1,
    color: { dark: "#0f0d0a", light: "#f5ecd7" },
  });
  return { nama: tamu.nama, kode: tamu.kode, qrSvg };
}

// ---------- metadata (judul tab & preview WhatsApp) ----------
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await createPublicClient()
    .from("invitations")
    .select("content")
    .eq("slug", slug)
    .maybeSingle();

  const parsed = contentSchema.safeParse(data?.content);
  if (!parsed.success) return { title: "Undangan Digital" };

  const c = parsed.data;
  const title = `Undangan Pernikahan ${c.mempelai_pria.panggilan} & ${c.mempelai_wanita.panggilan}`;
  return {
    title,
    description: "Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir.",
    openGraph: { title, images: c.foto_sampul ? [c.foto_sampul] : [] },
  };
}

// ---------- halaman ----------
export default function UndanganPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0f0d0a]" />}>
      <IsiUndangan params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function IsiUndangan({ params, searchParams }: Props) {
  const { slug } = await params;
  const { to, k, pratinjau } = await searchParams;

  const inv = await getInvitation(slug, typeof pratinjau === "string" ? pratinjau : undefined);
  if (!inv) notFound();

  const [ucapan, kartu] = await Promise.all([
    getUcapan(inv.id),
    inv.content.qr_checkin && typeof k === "string" && k.length <= 12
      ? getKartu(slug, k)
      : Promise.resolve(undefined),
  ]);

  const Template = templates[inv.templateId] ?? templates.elegan;
  const tamu = kartu?.nama ?? (typeof to === "string" ? to.slice(0, 60) : undefined);

  return (
    <ModeDemoProvider demo={inv.demo}>
      <Template slug={slug} content={inv.content} tamu={tamu} ucapan={ucapan} kartu={kartu} />
    </ModeDemoProvider>
  );
}