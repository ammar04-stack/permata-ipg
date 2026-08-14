"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import PageHeader from "@/components/admin/common/PageHeader";
import SearchInput from "@/components/admin/common/SearchInput";
import FormModal from "@/components/admin/common/FormModal";
import ConfirmDialog from "@/components/admin/common/ConfirmDialog";

import CommitteeForm from "@/components/admin/committee/CommitteeForm";
import CommitteeList from "@/components/admin/committee/CommitteeList";

import {
  getCommittees,
  deleteCommittee,
  updateCommitteeOrders,
} from "@/lib/services/committee.service";

import { Committee } from "@/lib/types/committee";

export default function CommitteePage() {

  // =====================================
  // STATE
  // =====================================

  const [committees, setCommittees] =
    useState<Committee[]>([]);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("Semua");

  const [open, setOpen] =
    useState(false);

  const [selectedCommittee, setSelectedCommittee] =
    useState<Committee | null>(null);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedDelete, setSelectedDelete] =
    useState<Committee | null>(null);

  // =====================================
  // LOAD DATA
  // =====================================

  useEffect(() => {

  async function fetchData() {

    const data = await getCommittees();

    setCommittees(data);

  }

  fetchData();

}, []);
async function refreshCommittees() {

  const data = await getCommittees();

  setCommittees(data);

}

  // =====================================
  // SEARCH + FILTER
  // =====================================

  const filteredCommittees =
    useMemo(() => {

      return committees.filter((committee) => {

        const searchMatch =

          committee.name
            .toLowerCase()
            .includes(search.toLowerCase())

          ||

          committee.position
            .toLowerCase()
            .includes(search.toLowerCase());

        const filterMatch =

          filter === "Semua"

            ? true

            : committee.group_name === filter;

        return searchMatch && filterMatch;

      });

    }, [
      committees,
      search,
      filter,
    ]);

  // =====================================
  // EDIT
  // =====================================

  function handleEdit(
    committee: Committee
  ) {

    setSelectedCommittee(committee);

    setOpen(true);

  }

  // =====================================
  // DELETE
  // =====================================

  function handleDelete(
    committee: Committee
  ) {

    setSelectedDelete(committee);

    setDeleteOpen(true);

  }

  async function confirmDelete() {

    if (!selectedDelete) return;

    await deleteCommittee(
      selectedDelete.id
    );

    await refreshCommittees();

    setDeleteOpen(false);

  }

// =====================================
// REORDER
// =====================================

async function handleReorder(
  reordered: Committee[]
) {

  // Tukar terus dalam UI
  setCommittees(reordered);

  // Simpan ke database
  await updateCommitteeOrders(

    reordered.map((item, index) => ({

      id: item.id,

      display_order: index + 1,

    }))

  );

}
    // =====================================
  // RENDER
  // =====================================

  return (
    <>

      <PageHeader
        title="Ahli Jawatankuasa"
        description="Urus Ahli Majlis Tertinggi dan Exco PERMATA."
        buttonLabel="+ Tambah Ahli"
        onAdd={() => {
          setSelectedCommittee(null);
          setOpen(true);
        }}
      />

      {/* Search */}

      <div className="mt-8">

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Cari Ahli..."
        />

      </div>

      {/* Filter */}

      <div className="mt-6 flex gap-3">

        {["Semua", "AMT", "EXCO"].map((item) => (

          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-xl px-5 py-2 font-medium transition ${
              filter === item
                ? "bg-teal-500 text-white"
                : "bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      {/* Senarai Ahli */}

      <div className="mt-8">

        <CommitteeList
          committees={filteredCommittees}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onReorder={handleReorder}
        />

      </div>

      {/* Modal Tambah / Edit */}

      <FormModal
        open={open}
        title={
          selectedCommittee
            ? "Kemaskini Ahli"
            : "Tambah Ahli"
        }
        onClose={() => setOpen(false)}
      >

        <CommitteeForm
          committee={selectedCommittee}
          onClose={() => {
            setOpen(false);
            refreshCommittees();
          }}
        />

      </FormModal>

      {/* Dialog Padam */}

      <ConfirmDialog
        open={deleteOpen}
        title="Padam Ahli"
        message={
          selectedDelete
            ? `Anda pasti ingin memadam "${selectedDelete.name}"?`
            : ""
        }
        onCancel={() => setDeleteOpen(false)}
        onConfirm={confirmDelete}
      />

    </>
  );

}