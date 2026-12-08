import { createClient } from "@/lib/supabase/client";
import { kompresGambar } from "./compress-image";

export async function uploadFoto(invitationId: string, file: File): Promise<string> {
  const blob = await kompresGambar(file);
  const acak = Math.random().toString(36).slice(2, 8);
  const path = `${invitationId}/${Date.now()}-${acak}.webp`;

  const supabase = createClient();
  const { error } = await supabase.storage.from("undangan").upload(path, blob, {
    contentType: "image/webp",
    cacheControl: "31536000",
  });
  if (error) throw error;

  return supabase.storage.from("undangan").getPublicUrl(path).data.publicUrl;
}

export async function uploadAudio(invitationId: string, file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "mp3";
  const path = `${invitationId}/musik-${Date.now()}.${ext}`;

  const supabase = createClient();
  const { error } = await supabase.storage.from("undangan").upload(path, file, {
    contentType: file.type || "audio/mpeg",
    cacheControl: "31536000",
  });
  if (error) throw error;

  return supabase.storage.from("undangan").getPublicUrl(path).data.publicUrl;
}