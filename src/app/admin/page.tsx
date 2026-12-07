"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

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

export default function AdminHome() {
  const [daftar, setDaftar] = useState<Baris[] | null>(null);

  useEffect(() => {
    createClient()
      .from("invitations")
      .select("id, slug, template_id, status, content")
      .order("created_at", { ascending: false })
      .then(({ data }) => setDaftar((data as Baris[]) ?? []));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Undangan</h1>
        <Link
          href="/admin/baru"
          className="rounded-full bg-stone-900 px-5 py-2 text-sm text-stone-50 hover:bg-stone-700"
        >
          + Undangan baru
        </Link>
      </div>

      {daftar === null && <p className="mt-6 text-sm text-stone-500">Memuat...</p>}
      {daftar?.length === 0 && <p className="mt-6 text-sm text-stone-500">Belum ada undangan.</p>}

      <div className="mt-6 grid gap-3">
        {daftar?.map((u) => (
          <div
            key={u.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4"
          >
            <div>
              <p className="font-semibold">
                {u.content.mempelai_pria?.panggilan ?? "?"} &amp; {u.content.mempelai_wanita?.panggilan ?? "?"}
              </p>
              <p className="text-sm text-stone-500">
                /u/{u.slug} · {u.template_id}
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
              <Link href={`/u/${u.slug}`} target="_blank" className="rounded-full border border-stone-300 px-4 py-1.5 text-sm">
                Lihat
              </Link>
              <Link href={`/admin/${u.id}`} className="rounded-full bg-stone-900 px-4 py-1.5 text-sm text-stone-50">
                Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}