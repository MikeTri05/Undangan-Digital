"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { hapusUndangan } from "@/lib/hapus-undangan";
import { daftarTemplate } from "@/templates/daftar";

type Baris = {
  id: string;
  slug: string;
  template_id: string;
  status: string;
  content: {
    mempelai_pria?: { panggilan?: string };
    mempelai_wanita?: { panggilan?: string };
  };
};

const SLUG_DEMO = new Set(daftarTemplate.map((t) => t.demoSlug));
const NAMA_TEMPLATE = Object.fromEntries(daftarTemplate.map((t) => [t.id, t.nama]));

export default function AdminHome() {
  const [daftar, setDaftar] = useState<Baris[] | null>(null);
  const [menghapus, setMenghapus] = useState<string | null>(null);
  const [info, setInfo] = useState<{ jenis: "ok" | "error"; teks: string } | null>(null);

  useEffect(() => {
    createClient()
      .from("invitations")
      .select("id, slug, template_id, status, content")
      .order("created_at", { ascending: false })
      .then(({ data }) => setDaftar((data as Baris[]) ?? []));
  }, []);

  async function hapus(u: Baris) {
    const nama = `${u.content.mempelai_pria?.panggilan ?? "?"} & ${u.content.mempelai_wanita?.panggilan ?? "?"}`;
    const ketik = prompt(
      `Hapus undangan "${nama}" secara permanen?\n\n` +
        `Semua tamu, RSVP, ucapan, foto, dan musik undangan ini akan ikut terhapus dan TIDAK bisa dikembalikan.\n\n` +
        `Ketik link undangan untuk konfirmasi: ${u.slug}`
    );
    if (ketik === null) return;
    if (ketik.trim() !== u.slug) {
      setInfo({ jenis: "error", teks: "Link yang diketik tidak cocok. Undangan tidak dihapus." });
      return;
    }

    setMenghapus(u.id);
    setInfo(null);
    try {
      await hapusUndangan(u.id);
      setDaftar((d) => d?.filter((x) => x.id !== u.id) ?? null);
      setInfo({ jenis: "ok", teks: `Undangan "${nama}" sudah dihapus.` });
    } catch (e) {
      setInfo({ jenis: "error", teks: `Gagal menghapus: ${(e as Error).message}` });
    }
    setMenghapus(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Undangan</h1>
        <Link href="/admin/baru" className="rounded-full bg-stone-900 px-5 py-2 text-sm text-stone-50 hover:bg-stone-700">
          + Undangan baru
        </Link>
      </div>

      {info && (
        <p
          className={`mt-4 rounded-xl px-4 py-2 text-sm ${
            info.jenis === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {info.teks}
        </p>
      )}

      {daftar === null && <p className="mt-6 text-sm text-stone-500">Memuat...</p>}
      {daftar?.length === 0 && <p className="mt-6 text-sm text-stone-500">Belum ada undangan.</p>}

      <div className="mt-6 grid gap-3">
        {daftar?.map((u) => {
          const demo = SLUG_DEMO.has(u.slug);
          return (
            <div
              key={u.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 ${
                menghapus === u.id ? "opacity-50" : ""
              }`}
            >
              <div>
                <p className="font-semibold">
                  {u.content.mempelai_pria?.panggilan ?? "?"} &amp; {u.content.mempelai_wanita?.panggilan ?? "?"}
                  {demo && (
                    <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-normal text-amber-800">
                      Demo katalog
                    </span>
                  )}
                </p>
                <p className="text-sm text-stone-500">
                  /u/{u.slug} · {NAMA_TEMPLATE[u.template_id] ?? u.template_id}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    u.status === "published" ? "bg-green-100 text-green-800" : "bg-stone-100 text-stone-600"
                  }`}
                >
                  {u.status === "published" ? "Terbit" : u.status === "draft" ? "Draft" : "Arsip"}
                </span>
                <Link
                  href={`/u/${u.slug}?to=Tamu Undangan&pratinjau=${u.id}`}
                  target="_blank"
                  className="rounded-full border border-stone-300 px-4 py-1.5 text-sm"
                >
                  Lihat
                </Link>
                <Link href={`/admin/${u.id}`} className="rounded-full bg-stone-900 px-4 py-1.5 text-sm text-stone-50">
                  Edit
                </Link>
                {demo ? (
                  <span className="px-2 text-xs text-stone-400" title="Dipakai sebagai demo di katalog">
                    🔒
                  </span>
                ) : (
                  <button
                    onClick={() => hapus(u)}
                    disabled={menghapus !== null}
                    className="rounded-full px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    {menghapus === u.id ? "Menghapus..." : "Hapus"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}