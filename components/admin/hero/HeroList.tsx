"use client";

import { useEffect, useState } from "react";

import {
  getHeroSlides,
  updateHeroSlide,
  deleteHeroSlide
} from "@/lib/services/hero.service";

import {
  HeroSlide,
} from "@/lib/types/hero";

import { supabase } from "@/lib/supabase";

export default function HeroList() {
  const [slides, setSlides] =
    useState<HeroSlide[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [deletingId, setDeletingId] =
    useState<string | null>(null);

  const [editingSlide, setEditingSlide] =
    useState<HeroSlide | null>(null);

  const [editTitle, setEditTitle] =
    useState("");

  const [editSubtitle, setEditSubtitle] =
    useState("");

  const [editOrderIndex, setEditOrderIndex] =
    useState(1);

  const [editActive, setEditActive] =
    useState(true);

  const [editImage, setEditImage] =
    useState<File | null>(null);

  const [editPreview, setEditPreview] =
    useState<string | null>(null);

  const [saving, setSaving] =
    useState(false);


  // =====================================================
  // LOAD HERO
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    async function fetchSlides() {
      try {
        const data =
          await getHeroSlides();

        if (!cancelled) {
          setSlides(data);
          setLoading(false);
        }
      } catch (error) {
        console.error(
          "Gagal mendapatkan Hero:",
          error
        );

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchSlides();

    return () => {
      cancelled = true;
    };
  }, []);


  // =====================================================
  // BUKA EDIT
  // =====================================================

  function handleEdit(slide: HeroSlide) {
    setEditingSlide(slide);

    setEditTitle(
      slide.title ?? ""
    );

    setEditSubtitle(
      slide.subtitle ?? ""
    );

    setEditOrderIndex(
      slide.order_index
    );

    setEditActive(
      slide.active
    );

    setEditImage(null);

    setEditPreview(
      slide.image_url ?? null
    );
  }


  // =====================================================
  // PILIH GAMBAR BAHARU
  // =====================================================

  function handleEditImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file =
      e.target.files?.[0];

    if (!file) {
      return;
    }

    setEditImage(file);

    const preview =
      URL.createObjectURL(file);

    setEditPreview(preview);
  }


  // =====================================================
  // SIMPAN EDIT
  // =====================================================

  async function handleSaveEdit(
  e: React.FormEvent
) {
  e.preventDefault();

  if (!editingSlide) {
    return;
  }

  try {
    setSaving(true);

    // =================================================
    // SIMPAN URL GAMBAR LAMA
    // =================================================

    const oldImageUrl =
      editingSlide.image_url;

    let imageUrl =
      editingSlide.image_url;


    // =================================================
    // UPLOAD GAMBAR BAHARU JIKA ADA
    // =================================================

    if (editImage) {

      const fileExt =
        editImage.name
          .split(".")
          .pop();

      const fileName =
        `${Date.now()}-${Math.random()
          .toString(36)
          .substring(2)}.${fileExt}`;

      const filePath =
        `slides/${fileName}`;


      // -----------------------------------------------
      // UPLOAD
      // -----------------------------------------------

      const {
        error: uploadError,
      } = await supabase.storage
        .from("hero")
        .upload(
          filePath,
          editImage,
          {
            cacheControl: "3600",
            upsert: false,
          }
        );


      if (uploadError) {
        throw uploadError;
      }


      // -----------------------------------------------
      // PUBLIC URL
      // -----------------------------------------------

      const {
        data: publicUrlData,
      } = supabase.storage
        .from("hero")
        .getPublicUrl(
          filePath
        );


      imageUrl =
        publicUrlData.publicUrl;
    }


    // =================================================
    // UPDATE DATABASE
    // =================================================

    const updated =
      await updateHeroSlide(
        editingSlide.id,
        {
          title: editTitle,
          subtitle: editSubtitle,
          image_url: imageUrl,
          order_index: editOrderIndex,
          active: editActive,
        }
      );


    // =================================================
    // UPDATE PAPARAN
    // =================================================

    setSlides((current) =>
      current.map((item) =>
        item.id === editingSlide.id
          ? updated
          : item
      )
    );


    // =================================================
    // PADAM GAMBAR LAMA
    // =================================================

    if (
      editImage &&
      oldImageUrl &&
      oldImageUrl !== imageUrl
    ) {

      try {

        // ---------------------------------------------
        // AMBIL PATH DARIPADA URL
        // ---------------------------------------------

        const marker =
          "/storage/v1/object/public/hero/";

        const markerIndex =
          oldImageUrl.indexOf(
            marker
          );


        if (
          markerIndex !== -1
        ) {

          const oldFilePath =
            oldImageUrl.substring(
              markerIndex +
                marker.length
            );


          console.log(
            "GAMBAR LAMA:",
            oldFilePath
          );


          // -------------------------------------------
          // DELETE STORAGE
          // -------------------------------------------

          const {
            error:
              deleteStorageError,
          } =
            await supabase.storage
              .from("hero")
              .remove([
                oldFilePath,
              ]);


          if (
            deleteStorageError
          ) {

            console.error(
              "Gagal memadam gambar lama:",
              deleteStorageError
            );

          } else {

            console.log(
              "Gambar lama berjaya dipadam:",
              oldFilePath
            );

          }

        }

      } catch (
        storageError
      ) {

        console.error(
          "Ralat ketika membersihkan gambar lama:",
          storageError
        );

      }

    }


    // =================================================
    // TUTUP MODAL
    // =================================================

    setEditingSlide(null);

    setEditImage(null);

    setEditPreview(null);


    alert(
      "Hero berjaya dikemas kini."
    );

  } catch (error) {

    console.error(
      "Gagal mengemas kini Hero:",
      error
    );

    alert(
      "Gagal mengemas kini Hero."
    );

  } finally {

    setSaving(false);

  }
}

  // =====================================================
  // TOGGLE AKTIF
  // =====================================================

  async function handleToggleActive(
    slide: HeroSlide
  ) {
    try {
      const updated =
        await updateHeroSlide(
          slide.id,
          {
            active: !slide.active,
          }
        );

      setSlides((current) =>
        current.map((item) =>
          item.id === slide.id
            ? updated
            : item
        )
      );

    } catch (error) {
      console.error(error);

      alert(
        "Gagal mengemas kini status Hero."
      );
    }
  }


  // =====================================================
  // PADAM
  // =====================================================

  async function handleDelete(
    slide: HeroSlide
  ) {
    const confirmed =
      window.confirm(
        `Padam Hero "${
          slide.title ??
          "Tanpa tajuk"
        }"?`
      );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(slide.id);

      await deleteHeroSlide(
        slide.id
      );

      setSlides((current) =>
        current.filter(
          (item) =>
            item.id !== slide.id
        )
      );

    } catch (error) {
      console.error(error);

      alert(
        "Gagal memadam Hero."
      );

    } finally {
      setDeletingId(null);
    }
  }


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        Sedang memuatkan Hero...
      </div>
    );
  }


  // =====================================================
  // TIADA DATA
  // =====================================================

  if (slides.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-slate-500">
          Belum ada Hero Slider.
        </p>
      </div>
    );
  }


  // =====================================================
  // PAPAR SENARAI
  // =====================================================

  return (
    <>
      <div className="space-y-5">

        {slides.map((slide) => (

          <div
            key={slide.id}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >

            <div className="grid md:grid-cols-[280px_1fr]">

              {/* GAMBAR */}

              <div className="relative h-52 bg-slate-100 md:h-full">

                {slide.image_url ? (
                  <img
                    src={slide.image_url}
                    alt={
                      slide.title ??
                      "Hero Slider"
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    Tiada gambar
                  </div>
                )}

              </div>


              {/* KANDUNGAN */}

              <div className="p-6">

                <div>

                  {/* STATUS */}

                  <div className="mb-2 flex items-center gap-3">

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      Slide #{slide.order_index}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        slide.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {slide.active
                        ? "Aktif"
                        : "Tidak Aktif"}
                    </span>

                  </div>


                  {/* TAJUK */}

                  <h3 className="text-xl font-bold text-slate-900">
                    {slide.title ||
                      "Tanpa tajuk"}
                  </h3>


                  {/* SUBTAJUK */}

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {slide.subtitle ||
                      "Tiada subtajuk"}
                  </p>

                </div>


                {/* BUTANG */}

                <div className="mt-6 flex flex-wrap gap-3">

                  {/* EDIT */}

                  <button
                    type="button"
                    onClick={() =>
                      handleEdit(slide)
                    }
                    className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-600"
                  >
                    Edit
                  </button>


                  {/* AKTIF */}

                  <button
                    type="button"
                    onClick={() =>
                      handleToggleActive(
                        slide
                      )
                    }
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      slide.active
                        ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        : "bg-teal-100 text-teal-700 hover:bg-teal-200"
                    }`}
                  >
                    {slide.active
                      ? "Nyahaktifkan"
                      : "Aktifkan"}
                  </button>


                  {/* PADAM */}

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(
                        slide
                      )
                    }
                    disabled={
                      deletingId ===
                      slide.id
                    }
                    className="rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                  >
                    {deletingId ===
                    slide.id
                      ? "Memadam..."
                      : "Padam"}
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>


      {/* ================================================= */}
      {/* MODAL EDIT */}
      {/* ================================================= */}

      {editingSlide && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">

            {/* HEADER */}

            <div className="mb-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Edit Hero
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Kemaskini maklumat Hero Slider.
              </p>

            </div>


            <form
              onSubmit={
                handleSaveEdit
              }
              className="space-y-6"
            >

              {/* GAMBAR */}

              <div>

                <label className="mb-2 block font-medium text-slate-700">
                  Gambar Hero
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={
                    handleEditImageChange
                  }
                  className="block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm"
                />


                {editPreview && (

                  <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">

                    <img
                      src={editPreview}
                      alt="Pratonton Hero"
                      className="h-64 w-full object-cover"
                    />

                  </div>

                )}

              </div>


              {/* TAJUK */}

              <div>

                <label className="mb-2 block font-medium text-slate-700">
                  Tajuk Hero
                </label>

                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) =>
                    setEditTitle(
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
                  required
                />

              </div>


              {/* SUBTAJUK */}

              <div>

                <label className="mb-2 block font-medium text-slate-700">
                  Subtajuk
                </label>

                <textarea
                  rows={3}
                  value={editSubtitle}
                  onChange={(e) =>
                    setEditSubtitle(
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
                  required
                />

              </div>


              {/* SUSUNAN */}

              <div>

                <label className="mb-2 block font-medium text-slate-700">
                  Susunan Slide
                </label>

                <input
                  type="number"
                  min={1}
                  value={
                    editOrderIndex
                  }
                  onChange={(e) =>
                    setEditOrderIndex(
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800"
                />

              </div>


              {/* AKTIF */}

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={
                    editActive
                  }
                  onChange={(e) =>
                    setEditActive(
                      e.target.checked
                    )
                  }
                  className="h-5 w-5 rounded"
                />

                <label className="font-medium text-slate-700">
                  Aktifkan Hero
                </label>

              </div>


              {/* BUTTON */}

              <div className="flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setEditingSlide(
                      null
                    )
                  }
                  className="rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  Batal
                </button>


                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-teal-500 px-5 py-3 font-semibold text-white transition hover:bg-teal-600 disabled:opacity-50"
                >
                  {saving
                    ? "Menyimpan..."
                    : "Simpan Perubahan"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </>
  );
}