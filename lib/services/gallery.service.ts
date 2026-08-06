import { supabase } from "../supabase";
import { GalleryImage } from "../types/gallery";

export async function getGallery(programId: string) {
  const { data, error } = await supabase
    .from("program_gallery")
    .select("*")
    .eq("program_id", programId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data as GalleryImage[];
}

export async function addGalleryImage(
  programId: string,
  image: string
) {
  return await supabase
    .from("program_gallery")
    .insert({
      program_id: programId,
      image,
    });
}

export async function deleteGalleryImage(id: string) {
  return await supabase
    .from("program_gallery")
    .delete()
    .eq("id", id);
}