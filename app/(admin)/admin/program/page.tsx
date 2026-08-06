"use client";

import { useState } from "react";

import ProgramHeader from "@/components/admin/program/ProgramHeader";
import ProgramList from "@/components/admin/program/ProgramList";
import ProgramModal from "@/components/admin/program/ProgramModal";
import ProgramForm from "@/components/admin/program/ProgramForm";
import ConfirmDialog from "@/components/admin/common/ConfirmDialog";
import { Program } from "@/lib/types/program";
import {
  deleteProgram,
} from "@/lib/services/program.service";

import {
  deleteProgramImage,
} from "@/lib/services/storage.service";

import { useRouter } from "next/navigation";

export default function ProgramPage() {

  // =========================
  // STATE
  // =========================

  const [open, setOpen] = useState(false);

  const [selectedProgram, setSelectedProgram] =
    useState<Program | null>(null);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedDelete, setSelectedDelete] =
    useState<Program | null>(null);
  
  const router = useRouter();

  // =========================
  // EDIT
  // =========================

  const handleEdit = (program: Program) => {
    setSelectedProgram(program);
    setOpen(true);
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete = (program: Program) => {
    setSelectedDelete(program);
    setDeleteOpen(true);
  };

  return (
    <>
      <ProgramHeader
        onAdd={() => {
          setSelectedProgram(null);
          setOpen(true);
        }}
      />

      <div className="mt-10">
        <ProgramList
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Modal Tambah / Edit */}

      <ProgramModal
        open={open}
        title={
          selectedProgram
            ? "Kemaskini Program"
            : "Tambah Program"
        }
        onClose={() => setOpen(false)}
      >
        <ProgramForm
          program={selectedProgram}
          onClose={() => setOpen(false)}
        />
      </ProgramModal>

      {/* Modal Padam */}

      <ConfirmDialog
        open={deleteOpen}
        title="Padam Program"
        message={
          selectedDelete
            ? `Anda pasti ingin memadam "${selectedDelete.title}"?`
            : ""
        }
        onCancel={() => setDeleteOpen(false)}
        onConfirm={async () => {
  if (!selectedDelete) return;

  try {
    await deleteProgramImage(selectedDelete.cover);

    await deleteProgram(selectedDelete.id);

    router.refresh();

    setDeleteOpen(false);

  } catch (err) {
    console.error(err);

    alert("Gagal memadam program.");
  }
}}
      />
    </>
  );
}