import { supabase } from "../supabase";

export async function deleteProgramImage(url: string) {
  const path = url.split("/programs/")[1];

  if (!path) return;

  const { error } = await supabase.storage
    .from("programs")
    .remove([path]);

  if (error) throw error;
}

export async function uploadProgramImage(file: File) {
  const fileExt = file.name.split(".").pop();

  const fileName = `${Date.now()}.${fileExt}`;

  const { error } = await supabase.storage
    .from("programs")
    .upload(fileName, file);

  if (error) {
  console.log(error);
  throw error;
}

  const { data } = supabase.storage
    .from("programs")
    .getPublicUrl(fileName);

  return data.publicUrl;
}
export async function uploadGalleryImage(file: File) {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("program-gallery")
    .upload(fileName, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from("program-gallery")
    .getPublicUrl(fileName);

  return data.publicUrl;
}

export async function deleteGalleryStorage(url: string) {
  const path = url.split("/program-gallery/")[1];

  if (!path) return;

  const { error } = await supabase.storage
    .from("program-gallery")
    .remove([path]);

  if (error) throw error;
}