"use client";

import Image from "next/image";
import { useState } from "react";
import { X, Upload } from "lucide-react";

import {
  createClient,
} from "@/lib/auth/client";

interface Props {
  images: string[] | string;
  setImages: React.Dispatch<
    React.SetStateAction<string[]>
  >;
}

export default function ExcoGallery({
  images,
  setImages,
}: Props) {
  const [uploading, setUploading] =
    useState(false);

  // =====================================================
  // NORMALISE IMAGES
  // =====================================================

  const safeImages: string[] = (() => {
    if (Array.isArray(images)) {
      return images.filter(
        (item): item is string =>
          typeof item === "string" &&
          item.trim() !== ""
      );
    }

    if (typeof images === "string") {
      const trimmed = images.trim();

      if (!trimmed) {
        return [];
      }

      if (trimmed.startsWith("[")) {
        try {
          const parsed =
            JSON.parse(trimmed);

          if (Array.isArray(parsed)) {
            return parsed.filter(
              (item): item is string =>
                typeof item ===
                  "string" &&
                item.trim() !== ""
            );
          }
        } catch (error) {
          console.error(
            "Gagal membaca data gambar EXCO:",
            error
          );
        }
      }

      return [trimmed];
    }

    return [];
  })();

  // =====================================================
  // UPLOAD GAMBAR
  // =====================================================

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = e.target.files;

    if (!files || files.length === 0) {
      return;
    }

    const supabase = createClient();

    try {
      setUploading(true);

      // Semak sesi admin
      const {
        data: { user },
      } = await supabase.auth.getUser();

      console.log(
        "EXCO STORAGE USER:",
        user?.email ?? "Tiada sesi"
      );

      if (!user) {
        throw new Error(
          "Sesi pentadbir tidak ditemui."
        );
      }

      const newUrls: string[] = [];

      for (
        const file of Array.from(files)
      ) {
        const safeFileName =
          file.name
            .replace(/\s+/g, "-")
            .replace(
              /[^a-zA-Z0-9._-]/g,
              ""
            );

        const fileName =
          `${crypto.randomUUID()}-${safeFileName}`;

        const filePath =
          `exco/${fileName}`;

        // ===============================================
        // UPLOAD KE STORAGE
        // ===============================================

        const {
          error: uploadError,
        } = await supabase.storage
          .from("committee")
          .upload(
            filePath,
            file,
            {
              cacheControl: "3600",
              upsert: false,
            }
          );

        if (uploadError) {
          console.error(
            "=== EXCO UPLOAD ERROR ==="
          );

          console.error(
            "MESSAGE:",
            uploadError.message
          );

          throw uploadError;
        }

        // ===============================================
        // PUBLIC URL
        // ===============================================

        const {
          data: publicUrlData,
        } = supabase.storage
          .from("committee")
          .getPublicUrl(
            filePath
          );

        newUrls.push(
          publicUrlData.publicUrl
        );
      }

      setImages([
        ...safeImages,
        ...newUrls,
      ]);

      // Reset input
      e.target.value = "";

    } catch (error) {
      console.error(
        "Gagal memuat naik gambar EXCO:",
        error
      );

      alert(
        "Gagal memuat naik gambar EXCO."
      );

    } finally {
      setUploading(false);
    }
  }

  // =====================================================
  // AMBIL PATH STORAGE DARIPADA URL
  // =====================================================

  function getStoragePath(
    imageUrl: string
  ) {
    const marker =
      "/storage/v1/object/public/committee/";

    const markerIndex =
      imageUrl.indexOf(marker);

    if (markerIndex === -1) {
      return null;
    }

    return imageUrl.substring(
      markerIndex + marker.length
    );
  }

  // =====================================================
  // PADAM GAMBAR
  // =====================================================

  async function handleDeleteImage(
    index: number
  ) {
    const imageUrl =
      safeImages[index];

    const confirmed =
      window.confirm(
        "Padam gambar ini?"
      );

    if (!confirmed) {
      return;
    }

    const supabase = createClient();

    try {
      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      if (!user) {
        throw new Error(
          "Sesi pentadbir tidak ditemui."
        );
      }

      // ===============================================
      // PADAM DARIPADA STORAGE
      // ===============================================

      const storagePath =
        getStoragePath(imageUrl);

      if (storagePath) {
        const {
          error: deleteError,
        } =
          await supabase.storage
            .from("committee")
            .remove([
              storagePath,
            ]);

        if (deleteError) {
          console.error(
            "=== EXCO DELETE ERROR ==="
          );

          console.error(
            "MESSAGE:",
            deleteError.message
          );

          throw deleteError;
        }
      }

      // ===============================================
      // PADAM DARIPADA STATE
      // ===============================================

      const updatedImages =
        safeImages.filter(
          (_, currentIndex) =>
            currentIndex !== index
        );

      setImages(
        updatedImages
      );

    } catch (error) {
      console.error(
        "Gagal memadam gambar EXCO:",
        error
      );

      alert(
        "Gagal memadam gambar EXCO."
      );
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="space-y-6">

      {/* ================================================= */}
      {/* UPLOAD */}
      {/* ================================================= */}

      <div>

        <label className="mb-3 block font-medium text-slate-700">
          Gambar EXCO
        </label>

        <label
          className="
            flex
            cursor-pointer
            items-center
            justify-center
            gap-3
            rounded-2xl
            border
            border-dashed
            border-slate-300
            bg-slate-50
            px-6
            py-7
            text-slate-600
            transition
            hover:border-teal-400
            hover:bg-teal-50
          "
        >
          <Upload
            size={22}
            className="text-teal-500"
          />

          <span className="font-medium">
            {uploading
              ? "Sedang memuat naik..."
              : "Pilih gambar dari komputer"}
          </span>

          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading}
            onChange={handleUpload}
            className="hidden"
          />

        </label>

        <p className="mt-2 text-sm text-slate-500">
          Anda boleh memilih lebih
          daripada satu gambar.
        </p>

      </div>

      {/* ================================================= */}
      {/* TIADA GAMBAR */}
      {/* ================================================= */}

      {safeImages.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">

          <p className="text-sm text-slate-500">
            Tiada gambar EXCO.
          </p>

        </div>
      )}

      {/* ================================================= */}
      {/* GALERI */}
      {/* ================================================= */}

      {safeImages.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {safeImages.map(
            (image, index) => (

              <div
                key={`${image}-${index}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
              >

                <div className="relative aspect-[4/3]">

                  <Image
                    src={image}
                    alt={`Gambar EXCO ${
                      index + 1
                    }`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />

                </div>

                {/* DELETE */}

                <button
                  type="button"
                  onClick={() =>
                    handleDeleteImage(
                      index
                    )
                  }
                  className="
                    absolute
                    right-3
                    top-3
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-red-500
                    text-white
                    shadow-lg
                    transition
                    hover:bg-red-600
                  "
                  aria-label="Padam gambar"
                >
                  <X size={17} />
                </button>

              </div>

            )
          )}

        </div>
      )}

    </div>
  );
}