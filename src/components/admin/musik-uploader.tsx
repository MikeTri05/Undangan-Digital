"use client";

import { useState, type ChangeEvent } from "react";
import { uploadAudio } from "@/lib/upload-foto";

type Props = {
  invitationId: string;
  nilai?: string;
  onChange: (url: string | undefined) => void;
};

export default function MusikUploader({ invitationId, nilai, onChange }: Props) {
  const [proses, setProses] = useState(false);
  const [error, setError] = useState("");

  async function pilih(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError("Ukuran file maksimal 10 MB.");
      return;
    }

    setProses(true);
    setError("");
    try {
      onChange(await uploadAudio(invitationId, file));
    } catch {
      setError("Gagal mengunggah. Gunakan file MP3 atau M4A, maksimal 10 MB.");
    }
    setProses(false);
  }

  return (
    <div className="grid gap-3">
      {nilai ? (
        <div className="flex flex-wrap items-center gap-3">
          <audio controls src={nilai} className="h-10 max-w-full" />
          <button type="button" onClick={() => onChange(undefined)} className="text-sm text-red-600">
            Hapus musik
          </button>
        </div>
      ) : (
        <p className="text-sm text-stone-400">Belum ada musik.</p>
      )}

      <label className="w-fit cursor-pointer rounded-full border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50">
        {proses ? "Mengunggah..." : nilai ? "Ganti musik" : "+ Pilih file musik"}
        <input
          type="file"
          accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/ogg,.mp3,.m4a,.ogg"
          onChange={pilih}
          disabled={proses}
          className="hidden"
        />
      </label>

      <p className="text-xs text-stone-400">MP3 atau M4A, maks 10 MB. Jangan lupa klik Simpan.</p>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}