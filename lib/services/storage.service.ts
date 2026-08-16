import {
  createClient,
} from "../auth/client";


// =====================================================
// CLIENT AUTHENTICATED
// =====================================================

function getStorageClient() {
  if (typeof window === "undefined") {
    throw new Error(
      "Operasi Storage hanya boleh dilakukan melalui browser."
    );
  }

  return createClient();
}


// =====================================================
// UNIVERSAL UPLOAD
// =====================================================

export async function uploadImage(
  bucket: string,
  file: File
): Promise<string> {
  const supabase =
    getStorageClient();

  const extension =
    file.name.split(".").pop();

  const fileName =
    `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${extension}`;

  const {
    data: {
      user,
    },
  } =
    await supabase.auth.getUser();

  console.log(
    "STORAGE USER:",
    user?.email ?? "Tiada sesi"
  );

  const {
    error,
  } =
    await supabase.storage
      .from(bucket)
      .upload(
        fileName,
        file,
        {
          cacheControl: "3600",
          upsert: false,
        }
      );

  if (error) {
    console.error(
      "=== STORAGE UPLOAD ERROR ==="
    );

    console.error(
      "MESSAGE:",
      error.message
    );

    console.error(
      "BUCKET:",
      bucket
    );

    throw error;
  }

  const {
    data,
  } =
    supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

  return data.publicUrl;
}


// =====================================================
// DELETE
// =====================================================

export async function deleteStorageImage(
  bucket: string,
  imageUrl: string
): Promise<void> {
  if (!imageUrl) {
    return;
  }

  const supabase =
    getStorageClient();

  const fileName =
    imageUrl.split("/").pop();

  if (!fileName) {
    return;
  }

  const {
    error,
  } =
    await supabase.storage
      .from(bucket)
      .remove([
        fileName,
      ]);

  if (error) {
    console.error(
      "=== STORAGE DELETE ERROR ==="
    );

    console.error(
      "MESSAGE:",
      error.message
    );

    console.error(
      "BUCKET:",
      bucket
    );

    throw error;
  }
}


// =====================================================
// COMMITTEE HELPER
// =====================================================

export async function uploadCommitteeImage(
  file: File
) {
  return uploadImage(
    "committee",
    file
  );
}


export async function deleteCommitteeImage(
  imageUrl: string
) {
  return deleteStorageImage(
    "committee",
    imageUrl
  );
}