import { supabase } from "../supabase";

// ===============================
// UNIVERSAL UPLOAD
// ===============================

export async function uploadImage(
  bucket: string,
  file: File
): Promise<string> {
  const extension = file.name.split(".").pop();

  const fileName =
    `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${extension}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(fileName, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(fileName);

  return data.publicUrl;
}

// ===============================
// DELETE
// ===============================

export async function deleteStorageImage(
  bucket: string,
  imageUrl: string
) {
  if (!imageUrl) return;

  const fileName =
    imageUrl.split("/").pop();

  if (!fileName) return;

  return await supabase.storage
    .from(bucket)
    .remove([fileName]);
}

// ===============================
// COMMITTEE HELPER
// ===============================

export async function uploadCommitteeImage(
  file: File
) {
  return uploadImage("committee", file);
}

export async function deleteCommitteeImage(
  imageUrl: string
) {
  return deleteStorageImage(
    "committee",
    imageUrl
  );
}