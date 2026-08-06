"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Program } from "@/lib/types/program";
import {
  createProgram,
  updateProgram,
} from "@/lib/services/program.service";
import { uploadProgramImage } from "@/lib/services/storage.service";
import GalleryManager from "./GalleryManager";

interface Props {
  program?: Program | null;
  onClose: () => void;
}

export default function ProgramForm({
  program,
  onClose,
}: Props) {
  const router = useRouter();

  // ===========================
  // STATE
  // ===========================

  const [title, setTitle] = useState(program?.title ?? "");
  const [category, setCategory] = useState(
    program?.category ?? "Sosial"
  );
  const [date, setDate] = useState(program?.date ?? "");
  const [location, setLocation] = useState(
    program?.location ?? ""
  );
  const [description, setDescription] = useState(
    program?.description ?? ""
  );

  const [cover, setCover] = useState(program?.cover ?? "");
  const [featured, setFeatured] = useState(
    program?.featured ?? false
  );

  const [uploading, setUploading] = useState(false);

  // ===========================
  // SUBMIT
  // ===========================

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    console.log("Butang Simpan ditekan");

    const slug = title
  .toLowerCase()
  .trim()
  .replace(/\s+/g, "-")
  .replace(/[^\w-]+/g, "");

    const data = {
      title,
      slug,
      category,
      date,
      location,
      description,
      cover,
      featured,
    };

    console.log("DATA YANG AKAN DISIMPAN:", data);

    try {
      if (program) {
        const result = await updateProgram(program.id, data);

        console.log("UPDATE:", result);
      } else {
        const result = await createProgram(data);

        console.log("CREATE:", result);
      }

      router.refresh();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan program.");
    }
  }

  // ===========================
  // UI
  // ===========================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Nama Program */}

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Nama Program
        </label>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Masukkan nama program"
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
        />
      </div>

      {/* Kategori & Tarikh */}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Kategori
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
          >
            <option>Sosial</option>
            <option>Akademik</option>
            <option>Kebajikan</option>
            <option>Sukan</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Tarikh
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
          />
        </div>
      </div>

      {/* Lokasi */}

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Lokasi
        </label>

        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
        />
      </div>

      {/* Cover */}

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Cover Program
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const file = e.target.files?.[0];

            if (!file) return;

            try {
              setUploading(true);

              const url = await uploadProgramImage(file);

              console.log("URL GAMBAR:", url);

              setCover(url);
            } catch (err) {
              console.error(err);
              alert("Gagal memuat naik gambar.");
            } finally {
              setUploading(false);
            }
          }}
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
        />

        {uploading && (
          <p className="mt-2 text-blue-600">
            Sedang memuat naik gambar...
          </p>
        )}

        {cover && (
          <p className="mt-2 text-green-600">
            ✓ Gambar berjaya dimuat naik.
          </p>
        )}
      </div>

      {/* Featured */}

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={featured}
          onChange={(e) => setFeatured(e.target.checked)}
        />

        <label className="font-medium text-slate-700">
          Jadikan sebagai Program Pilihan
        </label>
      </div>

      {/* Penerangan */}

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Penerangan
        </label>

        <textarea
          rows={5}
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
        />
      </div>

{program && (
  <div className="border-t pt-8">
    <h3 className="mb-4 text-xl font-semibold text-slate-900">
      Galeri Program
    </h3>

    <GalleryManager
      programId={program.id}
    />
  </div>
)}
      {/* Button */}

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl bg-slate-200 px-6 py-3 text-slate-700"
        >
          Batal
        </button>

        <button
          type="submit"
          disabled={uploading}
          className="rounded-xl bg-teal-500 px-6 py-3 text-white hover:bg-teal-600 disabled:opacity-50"
        >
          {uploading
            ? "Memuat naik..."
            : "Simpan Program"}
        </button>
      </div>
      
    </form>
  );
}