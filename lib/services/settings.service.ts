import { supabase } from "../supabase";

import { SiteSettings } from "@/lib/types/settings";

// =========================
// GET SETTINGS
// =========================

export async function getSettings(): Promise<SiteSettings | null> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Gagal mendapatkan tetapan:", error);
    return null;
  }

  return data;
}

// =========================
// UPDATE SETTINGS
// =========================

export async function updateSettings(
  id: string,
  settings: Partial<SiteSettings>
): Promise<SiteSettings> {

  const { data, error } = await supabase
    .from("site_settings")
    .update({
      ...settings,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Gagal mengemas kini tetapan:", error);
    throw error;
  }

  return data;
}