"use client";

import { useState, type ChangeEvent } from "react";
import { uploadFoto } from "@/lib/upload-foto";

type Props = {
  invitationId: string;
  nilai: string[];
  onChange: (urls: string[]) => void;
  maks: number;
};

export default function FotoUploader({ invitationId, nilai, onChange, maks }: Props) {
  const [sisaProses, setSisaProses] = useState(0);
  const [error, setError] = useState("");
  const penuh = nilai.length >= maks;

  async function pilih(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, maks - nilai.length);
    e.target.value = "";
    if (files.length === 0) return;

    setError("");
    setSisaProses(files.length);
    const baru: string[] = [];

    for (const file of files) {
      try {
        baru.push(await uploadFoto(invitationId, file));
      } catch {
        setError("Sebagian foto gagal diunggah. Pastikan formatnya JPG, PNG, atau WebP.");
      }
      setSisaProses((n) => n - 1);
    }

    onChange([...nilai, ...baru]);
  }

  function hapus(url: string) {
    onChange(nilai.filter((u) => u !== url));
  }

  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {nilai.map((url) => (
          <div key={url} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className="aspect-square w-full rounded-xl object-cover" />
            <button
              type="button"
              onClick={() => hapus(url)}
              className="absolute right-1 top-1 rounded-full bg-black/70 px-2 text-sm text-white"
              aria-label="Hapus foto"
            >
              ×
            </button>
          </div>
        ))}

        {!penuh && (
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-stone-300 text-center text-sm text-stone-500 hover:bg-stone-50">
            {sisaProses > 0 ? `Mengunggah ${sisaProses}...` : "+ Pilih foto"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple={maks > 1}
              onChange={pilih}
              disabled={sisaProses > 0}
              className="hidden"
            />
          </label>
        )}
      </div>

      <p className="text-xs text-stone-400">
        {nilai.length}/{maks} foto. Jangan lupa klik Simpan setelah selesai.
      </p>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}