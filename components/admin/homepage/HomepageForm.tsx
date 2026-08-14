"use client";

import { useEffect, useState } from "react";

import HeroList from "@/components/admin/hero/HeroList";
import HeroForm from "@/components/admin/hero/HeroForm";

import FormModal from "@/components/admin/common/FormModal";
import ConfirmDialog from "@/components/admin/common/ConfirmDialog";
import LoadingButton from "@/components/admin/common/LoadingButton";

import {
  getHeroSlides,
  deleteHeroSlide,
} from "@/lib/services/hero.service";

import {
  getHomepageSettings,
  updateHomepageSettings,
} from "@/lib/services/homepage.service";

import { HeroSlide } from "@/lib/types/hero";
import { HomepageSettings } from "@/lib/types/homepage";

export default function HomepageForm() {

  // =====================================================
  // 1. STATE HOMEPAGE
  // =====================================================

  const [settings, setSettings] =
    useState<HomepageSettings | null>(null);

  const [loadingData, setLoadingData] =
    useState(true);

  const [loading, setLoading] =
    useState(false);


  // =====================================================
  // 2. STATE YDP
  // =====================================================

  const [presidentName, setPresidentName] =
    useState("");

  const [presidentPosition, setPresidentPosition] =
    useState("");

  const [presidentImage, setPresidentImage] =
    useState("");

  const [presidentQuote, setPresidentQuote] =
    useState("");


  // =====================================================
  // 3. STATE HERO
  // =====================================================

  const [heroSlides, setHeroSlides] =
    useState<HeroSlide[]>([]);

  const [heroOpen, setHeroOpen] =
    useState(false);

  const [selectedHero, setSelectedHero] =
    useState<HeroSlide | null>(null);

  const [deleteHeroOpen, setDeleteHeroOpen] =
    useState(false);

  const [selectedDeleteHero, setSelectedDeleteHero] =
    useState<HeroSlide | null>(null);


  // =====================================================
  // 4. LOAD HOMEPAGE SETTINGS
  // =====================================================

  async function loadHomepageSettings() {

    const data =
      await getHomepageSettings();

    if (data) {

      setSettings(data);

      setPresidentName(
        data.president_name ?? ""
      );

      setPresidentPosition(
        data.president_position ?? ""
      );

      setPresidentImage(
        data.president_image ?? ""
      );

      setPresidentQuote(
        data.president_quote ?? ""
      );
    }
  }


  // =====================================================
  // 5. LOAD HERO SLIDES
  // =====================================================

  async function loadHeroSlides() {

    const data =
      await getHeroSlides();

    setHeroSlides(data);
  }


  // =====================================================
  // 6. LOAD SEMUA DATA
  // =====================================================

  useEffect(() => {

    async function loadData() {

      await Promise.all([
        loadHomepageSettings(),
        loadHeroSlides(),
      ]);

      setLoadingData(false);
    }

    loadData();

  }, []);


  // =====================================================
  // 7. TAMBAH HERO
  // =====================================================

  function handleAddHero() {

    setSelectedHero(null);

    setHeroOpen(true);
  }


  // =====================================================
  // 8. EDIT HERO
  // =====================================================

  function handleEditHero(
    slide: HeroSlide
  ) {

    setSelectedHero(slide);

    setHeroOpen(true);
  }


  // =====================================================
  // 9. PADAM HERO
  // =====================================================

  function handleDeleteHero(
    slide: HeroSlide
  ) {

    setSelectedDeleteHero(slide);

    setDeleteHeroOpen(true);
  }


  // =====================================================
  // 10. CONFIRM PADAM HERO
  // =====================================================

  async function confirmDeleteHero() {

    if (!selectedDeleteHero) {
      return;
    }

    try {

      await deleteHeroSlide(
        selectedDeleteHero.id
      );

      await loadHeroSlides();

      setDeleteHeroOpen(false);

      setSelectedDeleteHero(null);

      alert(
        "Hero Slider berjaya dipadam."
      );

    } catch (error) {

      console.error(error);

      alert(
        "Gagal memadam Hero Slider."
      );
    }
  }


  // =====================================================
  // 11. SIMPAN MAKLUMAT YDP
  // =====================================================

  async function handlePresidentSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    console.log(
      "BUTANG SIMPAN YDP DITEKAN"
    );

    if (!settings) {

      alert(
        "Tetapan laman utama tidak dijumpai."
      );

      return;
    }

    try {

      setLoading(true);

      await updateHomepageSettings(
        settings.id,
        {
          president_name:
            presidentName,

          president_position:
            presidentPosition,

          president_image:
            presidentImage,

          president_quote:
            presidentQuote,
        }
      );

      await loadHomepageSettings();

      alert(
        "Maklumat YDP berjaya dikemas kini."
      );

    } catch (error) {

      console.error(error);

      alert(
        "Gagal mengemas kini maklumat YDP."
      );

    } finally {

      setLoading(false);
    }
  }


  // =====================================================
  // 12. LOADING
  // =====================================================

  if (loadingData) {

    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">

        <p className="text-slate-500">
          Sedang memuatkan kandungan laman utama...
        </p>

      </div>
    );
  }


  // =====================================================
  // 13. PAPARAN
  // =====================================================

  return (

    <div className="space-y-8">


      {/* ================================================= */}
      {/* HERO LAMAN UTAMA */}
      {/* ================================================= */}

      <section className="rounded-3xl border border-slate-200 bg-white p-8">

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">
              Hero Laman Utama
            </h2>

            <p className="mt-2 text-slate-500">
              Urus gambar dan kandungan Hero
              yang dipaparkan pada laman utama.
            </p>

          </div>


          <button
            type="button"
            onClick={handleAddHero}
            className="rounded-xl bg-teal-500 px-5 py-3 font-semibold text-white transition hover:bg-teal-600"
          >
            + Tambah Hero
          </button>

        </div>


        <HeroList />

      </section>


      {/* ================================================= */}
      {/* MAKLUMAT YDP */}
      {/* ================================================= */}

      <form
        onSubmit={handlePresidentSubmit}
        className="rounded-3xl border border-slate-200 bg-white p-8"
      >

        <div className="mb-8">

          <h2 className="text-2xl font-bold text-slate-900">
            Maklumat Yang Dipertua
          </h2>

          <p className="mt-2 text-slate-500">
            Maklumat YDP yang dipaparkan pada
            laman utama PERMATA IPG.
          </p>

        </div>


        <div className="space-y-6">


          {/* NAMA YDP */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Nama YDP
            </label>

            <input
              type="text"
              value={presidentName}
              onChange={(e) =>
                setPresidentName(
                  e.target.value
                )
              }
              placeholder="Contoh: AMIRUL ASRI BIN RAMLEE"
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-teal-500"
            />

          </div>


          {/* JAWATAN */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Jawatan
            </label>

            <input
              type="text"
              value={presidentPosition}
              onChange={(e) =>
                setPresidentPosition(
                  e.target.value
                )
              }
              placeholder="Yang Dipertua PERMATA IPG"
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-teal-500"
            />

          </div>


          {/* IMAGE URL */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              URL Gambar YDP
            </label>

            <input
              type="text"
              value={presidentImage}
              onChange={(e) =>
                setPresidentImage(
                  e.target.value
                )
              }
              placeholder="/images/committee/ydp.jpg"
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-teal-500"
            />

            <p className="mt-2 text-sm text-slate-500">
              Buat masa ini masukkan URL gambar.
              Modul muat naik gambar akan kita sambungkan kemudian.
            </p>

          </div>


          {/* QUOTE */}

          <div>

            <label className="mb-2 block font-medium text-slate-700">
              Ucapan YDP
            </label>

            <textarea
              rows={5}
              value={presidentQuote}
              onChange={(e) =>
                setPresidentQuote(
                  e.target.value
                )
              }
              placeholder="Masukkan ucapan YDP..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-teal-500"
            />

          </div>


          {/* SIMPAN */}

          <div className="flex justify-end">

            <LoadingButton loading={loading}>
              Simpan Maklumat YDP
            </LoadingButton>

          </div>

        </div>

      </form>


      {/* ================================================= */}
      {/* MODAL TAMBAH / EDIT HERO */}
      {/* ================================================= */}

      <FormModal
        open={heroOpen}
        title={
          selectedHero
            ? "Kemaskini Hero"
            : "Tambah Hero"
        }
        onClose={() => {

          setHeroOpen(false);

          setSelectedHero(null);

        }}
      >

        <HeroForm
  onClose={() => {
    setHeroOpen(false);
  }}
/>

      </FormModal>


      {/* ================================================= */}
      {/* CONFIRM PADAM HERO */}
      {/* ================================================= */}

      <ConfirmDialog
        open={deleteHeroOpen}
        title="Padam Hero"
        message={
          selectedDeleteHero
            ? `Anda pasti ingin memadam Hero "${selectedDeleteHero.title}"?`
            : ""
        }
        onCancel={() => {

          setDeleteHeroOpen(false);

          setSelectedDeleteHero(null);

        }}
        onConfirm={
          confirmDeleteHero
        }
      />

    </div>
  );
}