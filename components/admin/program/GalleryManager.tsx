"use client";

import { useEffect, useState, } from "react";
import Image from "next/image";

import {
  getGallery,
  addGalleryImage,
  deleteGalleryImage,
} from "@/lib/services/gallery.service";

import {
  uploadGalleryImage,
  deleteGalleryStorage,
} from "@/lib/services/storage.service";

import { GalleryImage } from "@/lib/types/gallery";

interface Props {
  programId: string;
}

export default function GalleryManager({
  programId,
}: Props) {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);
async function refreshGallery() {
  const data = await getGallery(programId);
  setImages(data);
}

  useEffect(() => {
  async function fetchGallery() {
    const data = await getGallery(programId);
    setImages(data);
  }

  fetchGallery();
}, [programId]);

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = e.target.files;

    if (!files) return;

    setUploading(true);

    try {
      for (const file of Array.from(files)) {
        const url = await uploadGalleryImage(file);

        await addGalleryImage(programId, url);
      }

      await refreshGallery();

    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(image: GalleryImage) {
    await deleteGalleryStorage(image.image);

    await deleteGalleryImage(image.id);

    await refreshGallery();
  }

  return (
    <div className="space-y-6">

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleUpload}
         className="block w-full text-sm text-slate-700
      file:mr-4
      file:rounded-lg
      file:border-0
      file:bg-teal-500
      file:px-4
      file:py-2
      file:text-white
      file:hover:bg-teal-600
      cursor-pointer"
      />

      {uploading && (
        <p className="text-blue-600">
          Sedang memuat naik...
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

        {images.map((image) => (

          <div
            key={image.id}
            className="relative"
          >

            <Image
              src={image.image}
              alt=""
              width={300}
              height={200}
              className="rounded-xl object-cover"
            />

            <button
              onClick={() => handleDelete(image)}
              className="absolute right-2 top-2 rounded-full bg-red-500 px-3 py-1 text-white"
            >
              ✕
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}