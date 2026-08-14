"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import PageHeader from "@/components/admin/common/PageHeader";
import SearchInput from "@/components/admin/common/SearchInput";
import FormModal from "@/components/admin/common/FormModal";
import ConfirmDialog from "@/components/admin/common/ConfirmDialog";

import ProgramList from "@/components/admin/program/ProgramList";
import ProgramForm from "@/components/admin/program/ProgramForm";

import {
  getPrograms,
  deleteProgram,
} from "@/lib/services/program.service";

import { Program } from "@/lib/types/program";

export default function ProgramPage() {
  // =========================
  // STATE
  // =========================

  const [programs, setPrograms] = useState<Program[]>([]);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [selectedProgram, setSelectedProgram] =
    useState<Program | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedDelete, setSelectedDelete] =
    useState<Program | null>(null);

// =========================
// LOAD DATA
// =========================

useEffect(() => {
  const fetchPrograms = async () => {
    const data = await getPrograms();
    setPrograms(data);
  };

  fetchPrograms();
}, []);

async function loadPrograms() {
  const data = await getPrograms();
  setPrograms(data);
}

  // =========================
  // SEARCH
  // =========================

  const filteredPrograms = useMemo(() => {
    return programs.filter((program) =>
      program.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [programs, search]);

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

  async function confirmDelete() {
    if (!selectedDelete) return;

    await deleteProgram(selectedDelete.id);

    await loadPrograms();

    setDeleteOpen(false);
  }

  return (
    <>
      <PageHeader
        title="Pengurusan Program"
        description="Tambah dan urus program PERMATA IPG."
        buttonLabel="+ Tambah Program"
        onAdd={() => {
          setSelectedProgram(null);
          setOpen(true);
        }}
      />

      <div className="mt-8">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Cari Program..."
        />
      </div>

      <div className="mt-8">
        <ProgramList
          programs={filteredPrograms}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Modal Tambah / Edit */}

      <FormModal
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
          onClose={() => {
            setOpen(false);
            loadPrograms();
          }}
        />
      </FormModal>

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
        onConfirm={confirmDelete}
      />
    </>
  );
}