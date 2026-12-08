import { createClient } from "@/lib/supabase/client";

// Hapus undangan beserta semua file foto/musiknya di Storage.
// Tamu, RSVP, dan ucapan ikut terhapus otomatis (on delete cascade).
export async function hapusUndangan(id: string) {
  const sb = createClient();

  const { data: files } = await sb.storage.from("undangan").list(id, { limit: 1000 });
  if (files && files.length > 0) {
    await sb.storage.from("undangan").remove(files.map((f) => `${id}/${f.name}`));
  }

  const { error } = await sb.from("invitations").delete().eq("id", id);
  if (error) throw error;
}