"use client";

import { useEffect, useMemo, useState } from "react";

import PageHeader from "@/components/admin/common/PageHeader";
import SearchInput from "@/components/admin/common/SearchInput";
import FormModal from "@/components/admin/common/FormModal";
import ConfirmDialog from "@/components/admin/common/ConfirmDialog";

import MediaList from "@/components/admin/media/MediaList";
import MediaForm from "@/components/admin/media/MediaForm";

import {
  getGallery,
  deleteGallery,
} from "@/lib/services/gallery.service";

import {
  getPrograms,
} from "@/lib/services/program.service";

import { Gallery } from "@/lib/types/gallery";
import { Program } from "@/lib/types/program";

export default function MediaPage() {

  // =========================
  // STATE
  // =========================

  const [galleries, setGalleries] =
    useState<Gallery[]>([]);

  const [programs, setPrograms] =
    useState<Program[]>([]);

  const [search, setSearch] =
    useState("");

  const [open, setOpen] =
    useState(false);

  const [selectedGallery, setSelectedGallery] =
    useState<Gallery | null>(null);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedDelete, setSelectedDelete] =
    useState<Gallery | null>(null);

// =========================
// LOAD
// =========================

async function fetchData() {
  const [galleryData, programData] = await Promise.all([
    getGallery(),
    getPrograms(),
  ]);

  return {
    galleries: galleryData,
    programs: programData,
  };
}

useEffect(() => {
  let mounted = true;

  async function init() {
    const data = await fetchData();

    if (!mounted) return;

    setGalleries(data.galleries);
    setPrograms(data.programs);
  }

  init();

  return () => {
    mounted = false;
  };
}, []);
  // =========================
  // FILTER
  // =========================

  const filteredGallery = useMemo(() => {

    return galleries.filter((gallery) => {

      const program = programs.find(
        (item) => item.id === gallery.program_id
      );

      if (!program) return false;

      return program.title
        .toLowerCase()
        .includes(search.toLowerCase());

    });

  }, [galleries, programs, search]);


  // =========================
  // EDIT
  // =========================

  function handleEdit(
    gallery: Gallery
  ) {

    setSelectedGallery(gallery);

    setOpen(true);

  }


  // =========================
  // DELETE
  // =========================

  function handleDelete(
    gallery: Gallery
  ) {

    setSelectedDelete(gallery);

    setDeleteOpen(true);

  }


  async function confirmDelete() {

    if (!selectedDelete) return;

    await deleteGallery(
  selectedDelete.id
);

const data = await getGallery();

setGalleries(data);

setDeleteOpen(false);
setSelectedDelete(null);

  }
    // =========================
  // RETURN
  // =========================

  return (
    <>
      <PageHeader
        title="Media"
        description="Urus pautan Google Drive bagi setiap program."
        buttonLabel="+ Tambah Media"
        onAdd={() => {
          setSelectedGallery(null);
          setOpen(true);
        }}
      />

      {/* =========================
          SEARCH
      ========================= */}

      <div className="mt-8">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Cari Program..."
        />
      </div>

      {/* =========================
          MEDIA LIST
      ========================= */}

      <div className="mt-8">
        <MediaList
          galleries={filteredGallery}
          programs={programs}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* =========================
          ADD / EDIT MODAL
      ========================= */}

      <FormModal
        open={open}
        title={
          selectedGallery
            ? "Kemaskini Media"
            : "Tambah Media"
        }
        onClose={() => {
          setOpen(false);
          setSelectedGallery(null);
        }}
      >
        <MediaForm
  key={selectedGallery?.id ?? "new"}
  gallery={selectedGallery}
  onClose={async () => {
    setOpen(false);
    setSelectedGallery(null);

    const data = await getGallery();

    setGalleries(data);
  }}
/>
      </FormModal>

      {/* =========================
          DELETE CONFIRMATION
      ========================= */}

      <ConfirmDialog
        open={deleteOpen}
        title="Padam Media"
        message={
          selectedDelete
            ? "Anda pasti ingin memadam pautan Google Drive ini?"
            : ""
        }
        onCancel={() => {
          setDeleteOpen(false);
          setSelectedDelete(null);
        }}
        onConfirm={confirmDelete}
      />
    </>
  );
}