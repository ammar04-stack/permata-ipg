"use client";

import {
  Pencil,
  Trash2,
  FolderOpen,
  ExternalLink,
} from "lucide-react";

import { Gallery } from "@/lib/types/gallery";
import { Program } from "@/lib/types/program";

interface Props {
  gallery: Gallery;
  program?: Program;

  onEdit: (gallery: Gallery) => void;

  onDelete: (gallery: Gallery) => void;
}

export default function MediaCard({
  gallery,
  program,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">

      <div className="flex items-center justify-between p-6">

        {/* LEFT */}

        <div className="flex items-center gap-5">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100">

            <FolderOpen
              size={30}
              className="text-teal-600"
            />

          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-800">

              {program?.title ?? "Program"}

            </h2>

            <p className="mt-1 text-sm text-slate-500">

              {program?.date}

            </p>

            <a
              href={gallery.drive_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-teal-600 hover:text-teal-700"
            >

              <ExternalLink size={16} />

              Lihat Google Drive

            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex gap-3">

          <button
            onClick={() => onEdit(gallery)}
            className="rounded-xl bg-amber-500 p-3 text-white transition hover:bg-amber-600"
          >

            <Pencil size={18} />

          </button>

          <button
            onClick={() => onDelete(gallery)}
            className="rounded-xl bg-red-500 p-3 text-white transition hover:bg-red-600"
          >

            <Trash2 size={18} />

          </button>

        </div>

      </div>

    </div>
  );
}