"use client";

import { useState } from "react";

import LoadingButton from "@/components/admin/common/LoadingButton";

import {
  createHeroSlide,
} from "@/lib/services/hero.service";

import { supabase } from "@/lib/supabase";

interface HeroFormProps {
  onClose?: () => void;
}

export default function HeroForm({
  onClose,
}: HeroFormProps) {

  // =====================================================
  // STATE
  // =====================================================

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");

  const [orderIndex, setOrderIndex] = useState(1);

  const [active, setActive] = useState(true);

  const [imageFile, setImageFile] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(false);


  // =====================================================
  // PILIH GAMBAR
  // =====================================================

  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const file =
      e.target.files?.[0];

    if (!file) {
      return;
    }

    setImageFile(file);

    const imagePreview =
      URL.createObjectURL(file);

    setPreview(imagePreview);
  }


  // =====================================================
  // SUBMIT
  // =====================================================

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    if (!imageFile) {

      alert(
        "Sila pilih gambar Hero terlebih dahulu."
      );

      return;
    }

    try {

      setLoading(true);


      // =================================================
      // 1. NAMA FAIL
      // =================================================

      const fileExt =
        imageFile.name
          .split(".")
          .pop();

      const fileName =
        `${Date.now()}-${Math.random()
          .toString(36)
          .substring(2)}.${fileExt}`;


      const filePath =
        `slides/${fileName}`;


      // =================================================
      // 2. UPLOAD KE STORAGE
      // =================================================

      const {
        error: uploadError,
      } = await supabase.storage
        .from("hero")
        .upload(
          filePath,
          imageFile,
          {
            cacheControl: "3600",
            upsert: false,
          }
        );


      if (uploadError) {

        console.error(
          "UPLOAD ERROR:",
          uploadError
        );

        throw uploadError;
      }


      // =================================================
      // 3. DAPATKAN PUBLIC URL
      // =================================================

      const {
        data: publicUrlData,
      } = supabase.storage
        .from("hero")
        .getPublicUrl(filePath);


      const imageUrl =
        publicUrlData.publicUrl;


      console.log(
        "IMAGE URL:",
        imageUrl
      );


      // =================================================
      // 4. SIMPAN DATA HERO
      // =================================================

      await createHeroSlide({

        title,

        subtitle,

        image_url:
          imageUrl,

        order_index:
          orderIndex,

        active,

      });


      // =================================================
      // 5. BERJAYA
      // =================================================

      alert(
        "Hero berjaya ditambah."
      );


      // Reset

      setTitle("");

      setSubtitle("");

      setOrderIndex(1);

      setActive(true);

      setImageFile(null);

      setPreview(null);


      if (onClose) {
        onClose();
      }


    } catch (error) {

      console.error(
        "GAGAL TAMBAH HERO:",
        error
      );

      alert(
        "Gagal menambah Hero."
      );

    } finally {

      setLoading(false);

    }

  }


  // =====================================================
  // FORM
  // =====================================================

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >


      {/* ================================================= */}
      {/* GAMBAR */}
      {/* ================================================= */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Gambar Hero
        </label>


        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm"
        />


        {/* PREVIEW */}

        {preview && (

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">

            <img
              src={preview}
              alt="Pratonton Hero"
              className="h-64 w-full object-cover"
            />

          </div>

        )}

      </div>


      {/* ================================================= */}
      {/* TAJUK */}
      {/* ================================================= */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Tajuk Hero
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          placeholder="Contoh: Program PERMATA IPG"
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
          required
        />

      </div>


      {/* ================================================= */}
      {/* SUBTAJUK */}
      {/* ================================================= */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Subtajuk
        </label>

        <textarea
          rows={3}
          value={subtitle}
          onChange={(e) =>
            setSubtitle(e.target.value)
          }
          placeholder="Penerangan ringkas..."
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
          required
        />

      </div>


      {/* ================================================= */}
      {/* SUSUNAN */}
      {/* ================================================= */}

      <div>

        <label className="mb-2 block font-medium text-slate-700">
          Susunan Slide
        </label>

        <input
          type="number"
          min={1}
          value={orderIndex}
          onChange={(e) =>
            setOrderIndex(
              Number(e.target.value)
            )
          }
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
        />

      </div>


      {/* ================================================= */}
      {/* AKTIF */}
      {/* ================================================= */}

      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={active}
          onChange={(e) =>
            setActive(
              e.target.checked
            )
          }
          className="h-5 w-5 rounded"
        />

        <label className="font-medium text-slate-700">
          Aktifkan Hero
        </label>

      </div>


      {/* ================================================= */}
      {/* BUTTON */}
      {/* ================================================= */}

      <div className="flex justify-end">

        <LoadingButton
          loading={loading}
        >
          Tambah Hero
        </LoadingButton>

      </div>

    </form>

  );
}