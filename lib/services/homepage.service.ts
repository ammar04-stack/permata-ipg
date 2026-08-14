import { supabase } from "../supabase";
import { HomepageSettings } from "../types/homepage";

export async function getHomepageSettings(): Promise<HomepageSettings | null> {
  const { data, error } = await supabase
    .from("homepage_settings")
    .select("*")
    .limit(1)
    .single();

  console.log("HOMEPAGE DATA:", data);
  console.log("HOMEPAGE ERROR:", error);

  if (error) {
    console.error("Gagal mendapatkan tetapan laman utama:", error);
    return null;
  }

  return data;
}

export async function updateHomepageSettings(
  id: string,
  settings: Partial<HomepageSettings>
) {
  console.log("=== UPDATE YDP ===");
  console.log("ID:", id);
  console.log("SETTINGS:", settings);

  const { data, error } = await supabase
    .from("homepage_settings")
    .update(settings)
    .eq("id", id)
    .select();

  console.log("UPDATE DATA:", data);
  console.log("UPDATE ERROR:", error);

  if (error) {
    console.error(
      "Gagal mengemas kini maklumat YDP:",
      error
    );

    throw error;
  }

  return data;
}
export async function uploadPresidentImage(
  file: File
): Promise<string> {
  const fileExt = file.name.split(".").pop();
  const fileName = `president-${Date.now()}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from("president")
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    console.error(
      "Gagal memuat naik gambar YDP:",
      uploadError
    );

    throw uploadError;
  }

  const { data } = supabase.storage
    .from("president")
    .getPublicUrl(fileName);

  return data.publicUrl;
}