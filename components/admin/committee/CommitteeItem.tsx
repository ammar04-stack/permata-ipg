"use client";

import Image from "next/image";

import {
  Pencil,
  Trash2,
  GripVertical,
} from "lucide-react";

import {
  useSortable,
} from "@dnd-kit/sortable";

import {
  CSS,
} from "@dnd-kit/utilities";

import { Committee } from "@/lib/types/committee";

interface Props {
  committee: Committee;
  onEdit: (committee: Committee) => void;
  onDelete: (committee: Committee) => void;
}

export default function CommitteeItem({
  committee,
  onEdit,
  onDelete,
}: Props) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: committee.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // =====================================================
  // NORMALISE GAMBAR
  // =====================================================

  function getSafeImage(
    value: unknown
  ): string {
    if (!value) {
      return "";
    }

    // Kalau memang array
    if (Array.isArray(value)) {
      const first = value[0];

      return typeof first === "string"
        ? first
        : "";
    }

    // Kalau string
    if (typeof value === "string") {

      const trimmed =
        value.trim();

      // Kalau string JSON seperti:
      // ["https://..."]
      if (
        trimmed.startsWith("[")
      ) {
        try {
          const parsed =
            JSON.parse(trimmed);

          if (
            Array.isArray(parsed) &&
            typeof parsed[0] === "string"
          ) {
            return parsed[0];
          }
        } catch {
          return "";
        }
      }

      // URL biasa atau path /images/...
      return trimmed;
    }

    return "";
  }

  // =====================================================
  // PILIH GAMBAR PREVIEW
  // =====================================================

// =====================================================
// NORMALISE SENARAI GAMBAR EXCO
// =====================================================

function getSafeImages(
  value: unknown
): string[] {
  if (!value) {
    return [];
  }

  // Sudah dalam bentuk array
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string =>
        typeof item === "string" &&
        item.trim() !== ""
    );
  }

  // Kalau Supabase pulangkan JSON string
  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) {
      return [];
    }

    try {
      const parsed =
        JSON.parse(trimmed);

      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string =>
            typeof item === "string" &&
            item.trim() !== ""
        );
      }
    } catch {
      // Kalau hanya satu URL biasa
      return [trimmed];
    }
  }

  return [];
}


// =====================================================
// PILIH GAMBAR PREVIEW
// =====================================================

const excoImages =
  getSafeImages(
    committee.images
  );

const preview =
  committee.group_name === "AMT"
    ? getSafeImage(
        committee.front_image ||
        committee.image
      )
    : excoImages[0] ||
      getSafeImage(
        committee.image
      );

  // =====================================================
  // UI
  // =====================================================

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 ${
        isDragging
          ? "scale-[1.02] shadow-2xl ring-2 ring-teal-400"
          : ""
      }`}
    >

      <div className="flex gap-6 p-6">

        {/* Drag Handle */}

        <div
          {...attributes}
          {...listeners}
          className="
            flex
            cursor-grab
            items-center
            justify-center
            rounded-xl
            bg-slate-100
            px-3
            text-slate-500
            hover:bg-slate-200
            active:cursor-grabbing
          "
        >
          <GripVertical size={22} />
        </div>

        {/* Preview */}

        <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-100">

          {preview ? (
            <Image
              src={preview}
              alt={committee.name}
              fill
              sizes="128px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-3 text-center text-sm text-slate-400">
              Tiada Gambar
            </div>
          )}

        </div>

        {/* Maklumat */}

        <div className="flex flex-1 flex-col justify-center">

          <div className="flex flex-wrap items-center gap-3">

            <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">
              {committee.group_name}
            </span>

            {committee.active && (
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Aktif
              </span>
            )}

          </div>

          <h2 className="mt-3 text-2xl font-bold text-slate-800">
            {committee.name}
          </h2>

          <p className="mt-1 text-slate-600">
            {committee.position}
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {committee.portfolio}
          </p>

        </div>

        {/* Action */}

        <div className="flex flex-col justify-center gap-3">

          <button
            type="button"
            onClick={() =>
              onEdit(committee)
            }
            className="
              rounded-xl
              bg-amber-500
              p-3
              text-white
              transition
              hover:bg-amber-600
            "
          >
            <Pencil size={18} />
          </button>

          <button
            type="button"
            onClick={() =>
              onDelete(committee)
            }
            className="
              rounded-xl
              bg-red-500
              p-3
              text-white
              transition
              hover:bg-red-600
            "
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}