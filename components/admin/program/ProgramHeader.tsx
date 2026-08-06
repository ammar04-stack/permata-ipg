"use client";

import { Plus } from "lucide-react";

interface Props {
  onAdd: () => void;
}

export default function ProgramHeader({
  onAdd,
}: Props) {
  return (
    <div className="flex items-center justify-between">

      <div>

        <h1 className="text-4xl font-bold">
          Program
        </h1>

        <p className="mt-2 text-slate-500">
          Urus semua program PERMATA IPG.
        </p>

      </div>

      <button
        onClick={onAdd}
        className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-white hover:bg-teal-600"
      >
        <Plus size={18} />

        Tambah Program
      </button>

    </div>
  );
}