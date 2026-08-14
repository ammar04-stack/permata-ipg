import { supabase } from "../supabase";
import { Gallery } from "../types/gallery";

// =====================================================
// GET SEMUA GALERI
// =====================================================

export async function getGallery(): Promise<Gallery[]> {
  const { data, error } = await supabase
    .from("gallery")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "Gagal mendapatkan media:",
      error
    );

    return [];
  }

  return data as Gallery[];
}

// =====================================================
// GET GALERI BERDASARKAN PROGRAM
// =====================================================

export async function getGalleryByProgram(
  program_id: string
): Promise<Gallery | null> {
  const { data, error } = await supabase
    .from("gallery")
    .select("*")
    .eq("program_id", program_id)
    .maybeSingle();

  if (error) {
    console.error(
      "Gagal mendapatkan media program:",
      error
    );

    return null;
  }

  return data as Gallery | null;
}

// =====================================================
// SIMPAN / KEMASKINI GALERI
// =====================================================

export async function saveGallery(
  gallery: Partial<Gallery>
) {
  if (!gallery.program_id) {
    throw new Error(
      "Program ID diperlukan."
    );
  }

  if (!gallery.drive_url) {
    throw new Error(
      "Pautan Google Drive diperlukan."
    );
  }

  const exist =
    await getGalleryByProgram(
      gallery.program_id
    );

  // ===================================================
  // UPDATE JIKA SUDAH ADA
  // ===================================================

  if (exist) {
    const { data, error } = await supabase
      .from("gallery")
      .update({
        drive_url:
          gallery.drive_url,
      })
      .eq("id", exist.id)
      .select()
      .single();

    console.log(
      "UPDATE MEDIA DATA:",
      data
    );

    console.log(
      "UPDATE MEDIA ERROR:",
      error
    );

    if (error) {
      console.error(
        "Gagal mengemas kini media:",
        error
      );

      throw error;
    }

    return data;
  }

  // ===================================================
  // INSERT JIKA BELUM ADA
  // ===================================================

  console.log("=== CREATE MEDIA ===");
console.log("PROGRAM ID:", gallery.program_id);
console.log("DRIVE URL:", gallery.drive_url);

  const { data, error } = await supabase
    .from("gallery")
    .insert({
      program_id:
        gallery.program_id,

      drive_url:
        gallery.drive_url,
    })
    .select()
    .single();

  console.log(
    "CREATE MEDIA DATA:",
    data
  );

  console.log(
    "CREATE MEDIA ERROR:",
    error
  );

  if (error) {
  console.error("=== CREATE MEDIA ERROR ===");

  console.error("ERROR:", error);
  console.error("MESSAGE:", error.message);
  console.error("CODE:", error.code);
  console.error("DETAILS:", error.details);
  console.error("HINT:", error.hint);

  throw error;
}

  return data;
}

// =====================================================
// PADAM GALERI
// =====================================================

export async function deleteGallery(
  id: string
) {
  const { error } = await supabase
    .from("gallery")
    .delete()
    .eq("id", id);

  if (error) {
    console.error(
      "Gagal memadam media:",
      error
    );

    throw error;
  }

  return true;
}