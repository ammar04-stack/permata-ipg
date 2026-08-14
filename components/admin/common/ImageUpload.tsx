"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  value: string;
  onChange: (url: string) => void;
  uploadFunction: (file: File) => Promise<string>;
  label?: string;
}

export default function ImageUpload({
  value,
  onChange,
  uploadFunction,
  label,
}: Props) {
  const [uploading, setUploading] =
    useState(false);

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);

      const url =
        await uploadFunction(file);

      onChange(url);

    } catch (error) {

      console.error(error);

      alert("Gagal memuat naik gambar.");

    } finally {

      setUploading(false);

    }
  }

  return (
    <div className="space-y-4">

      {label && (

        <label className="font-medium text-slate-700">
          {label}
        </label>

      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="
          block
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          p-3
          text-slate-700
          file:mr-4
          file:rounded-lg
          file:border-0
          file:bg-teal-500
          file:px-4
          file:py-2
          file:text-white
          file:hover:bg-teal-600
        "
      />

      {uploading && (

        <div className="rounded-xl bg-blue-50 p-4 text-blue-600">

          Sedang memuat naik gambar...

        </div>

      )}

      {value && (

        <div className="overflow-hidden rounded-2xl border border-slate-200">

          <Image
            src={value}
            alt="Preview"
            width={800}
            height={600}
            className="aspect-video w-full object-cover"
          />

        </div>

      )}

    </div>
  );
}