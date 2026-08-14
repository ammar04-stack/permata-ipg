"use client";

import { useState } from "react";
import Image from "next/image";

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface ExcoCardProps {
  name: string;
  position: string;
  portfolio: string;
  tasks: string[] | string;
  images: string[] | string;
}

// =====================================================
// NORMALISE ARRAY
// =====================================================

function normalizeStringArray(
  value: string[] | string
): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string =>
        typeof item === "string" &&
        item.trim() !== ""
    );
  }

  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) {
      return [];
    }

    try {
      const parsed = JSON.parse(trimmed);

      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string =>
            typeof item === "string" &&
            item.trim() !== ""
        );
      }
    } catch {
      return [trimmed];
    }
  }

  return [];
}

export default function ExcoCard({
  name,
  position,
  portfolio,
  tasks,
  images,
}: ExcoCardProps) {
  const [current, setCurrent] = useState(0);

  // =====================================================
  // SAFE DATA
  // =====================================================

  const safeImages =
    normalizeStringArray(images);

  const safeTasks =
    normalizeStringArray(tasks);

  // =====================================================
  // SLIDER
  // =====================================================

  function nextImage() {
    if (safeImages.length <= 1) {
      return;
    }

    setCurrent(
      (prev) =>
        (prev + 1) % safeImages.length
    );
  }

  function prevImage() {
    if (safeImages.length <= 1) {
      return;
    }

    setCurrent((prev) =>
      prev === 0
        ? safeImages.length - 1
        : prev - 1
    );
  }

  const currentImage =
    safeImages[current] ??
    safeImages[0] ??
    null;

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-lg">

      <div className="grid items-stretch lg:grid-cols-[340px_1fr] lg:gap-10">

        {/* ================================================= */}
        {/* GAMBAR */}
        {/* ================================================= */}

        <div className="flex flex-col items-center justify-center bg-slate-950 px-6 py-8">

          <div className="relative h-[400px] w-[280px] overflow-hidden rounded-3xl bg-slate-900 shadow-xl">

            {currentImage ? (
              <Image
                src={currentImage}
                alt={name}
                fill
                sizes="280px"
                className="object-cover transition-all duration-500"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-slate-500">
                Tiada gambar EXCO
              </div>
            )}

            {/* Navigasi gambar */}

            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Gambar sebelumnya"
                  className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-black/50
                    p-2
                    text-white
                    backdrop-blur-sm
                    transition
                    hover:bg-teal-500
                  "
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Gambar seterusnya"
                  className="
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-black/50
                    p-2
                    text-white
                    backdrop-blur-sm
                    transition
                    hover:bg-teal-500
                  "
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

          </div>

          {/* Indicator */}

          {safeImages.length > 1 && (
            <div className="mt-5 flex gap-2">

              {safeImages.map(
                (_, index) => (

                  <button
                    key={index}
                    type="button"
                    onClick={() =>
                      setCurrent(index)
                    }
                    aria-label={`Lihat gambar ${
                      index + 1
                    }`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      current === index
                        ? "w-8 bg-teal-400"
                        : "w-2 bg-slate-500 hover:bg-slate-300"
                    }`}
                  />

                )
              )}

            </div>
          )}

        </div>

        {/* ================================================= */}
        {/* MAKLUMAT */}
        {/* ================================================= */}

        <div className="flex flex-col justify-center px-8 py-10 lg:px-12">

          <p className="text-sm uppercase tracking-[0.3em] text-teal-400">
            {portfolio}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white lg:text-4xl">
            {name}
          </h2>

          <p className="mt-2 text-lg text-gray-300">
            {position}
          </p>

          <div className="my-6 h-px bg-slate-700" />

          <h3 className="mb-5 text-xl font-semibold text-white">
            Portfolio Tugas
          </h3>

          {/* ================================================= */}
          {/* SENARAI TUGAS */}
          {/* ================================================= */}

          {safeTasks.length > 0 ? (
            <div className="space-y-4">

              {safeTasks.map(
                (task, index) => (

                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-teal-400"
                    />

                    <p className="leading-7 text-gray-300">
                      {task}
                    </p>
                  </div>

                )
              )}

            </div>
          ) : (
            <p className="text-gray-500">
              Tiada portfolio tugas dipaparkan.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}