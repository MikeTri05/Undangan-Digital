"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { kontenAwal } from "@/lib/default-content";
import { daftarTemplate } from "@/templates/daftar";

export default function UndanganBaru() {
  const router = useRouter();
  const [templateId, setTemplateId] = useState(daftarTemplate[0]?.id ?? "elegan");
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function buat(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      router.replace("/admin/login");
      return;
    }

    const { data, error } = await supabase
      .from("invitations")
      .insert({
        owner_id: user.id,
        template_id: templateId,
        slug,
        status: "draft",
        content: kontenAwal(),
      })
      .select("id")
      .single();

    setLoading(false);
    if (error) {
      setError(error.code === "23505" ? "Link ini sudah dipakai, pilih yang lain." : error.message);
      return;
    }
    router.push(`/admin/${data.id}`);
  }

  return (
    <form onSubmit={buat} className="mx-auto grid max-w-xl gap-6">
      <h1 className="text-2xl font-semibold">Undangan baru</h1>

      <div className="grid gap-2">
        <p className="text-sm text-stone-600">Template pilihan klien</p>
        {daftarTemplate.map((t) => (
          <label
            key={t.id}
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border bg-white p-4 ${
              templateId === t.id ? "border-stone-900" : "border-stone-200"
            }`}
          >
            <input
              type="radio"
              name="template"
              checked={templateId === t.id}
              onChange={() => setTemplateId(t.id)}
              className="mt-1"
            />
            <span>
              <span className="block font-semibold">{t.nama}</span>
              <span className="block text-sm text-stone-500">{t.deskripsi}</span>
            </span>
          </label>
        ))}
      </div>

      <label className="grid gap-1 text-sm">
        <span className="text-stone-600">Link undangan</span>
        <div className="flex items-center rounded-xl border border-stone-300 bg-white px-3">
          <span className="text-stone-400">/u/</span>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
            placeholder="rizky-ayu"
            required
            minLength={3}
            maxLength={60}
            className="w-full py-2 pl-1 outline-none"
          />
        </div>
        <span className="text-xs text-stone-400">Huruf kecil, angka, dan tanda strip saja.</span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-stone-900 px-5 py-2.5 text-stone-50 hover:bg-stone-700 disabled:opacity-60"
      >
        {loading ? "Membuat..." : "Buat dan lanjut isi data"}
      </button>
      {error && <p className="text-center text-sm text-red-600">{error}</p>}
    </form>
  );
}