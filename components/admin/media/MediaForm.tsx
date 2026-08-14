"use client";

import { useEffect, useState } from "react";

import LoadingButton from "@/components/admin/common/LoadingButton";

import { Gallery } from "@/lib/types/gallery";
import { Program } from "@/lib/types/program";

import {
  getPrograms,
} from "@/lib/services/program.service";

import {
  saveGallery,
} from "@/lib/services/gallery.service";

interface Props {
  gallery?: Gallery | null;
  onClose: () => void;
}

export default function MediaForm({
  gallery,
  onClose,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [programs, setPrograms] =
    useState<Program[]>([]);

  const [programId, setProgramId] =
    useState(
      gallery?.program_id ?? ""
    );

  const [driveUrl, setDriveUrl] =
    useState(
      gallery?.drive_url ?? ""
    );

  // =====================================================
  // LOAD PROGRAM
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    async function loadPrograms() {
      try {
        const data =
          await getPrograms();

        if (!cancelled) {
          setPrograms(data);
        }
      } catch (error) {
        console.error(
          "Gagal mendapatkan senarai program:",
          error
        );
      }
    }

    loadPrograms();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // SUBMIT
  // =====================================================

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!programId) {
      alert(
        "Sila pilih program."
      );

      return;
    }

    if (!driveUrl.trim()) {
      alert(
        "Sila masukkan pautan Google Drive."
      );

      return;
    }

    try {
      setLoading(true);

      await saveGallery({
        program_id:
          programId,

        drive_url:
          driveUrl.trim(),
      });

      alert(
        gallery
          ? "Media berjaya dikemas kini."
          : "Media berjaya ditambah."
      );

      onClose();

    } catch (error) {
      console.error(
        "Gagal menyimpan media:",
        error
      );

      alert(
        "Gagal menyimpan media."
      );

    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      {/* Program */}

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Program
        </label>

        <select
          value={programId}
          onChange={(e) =>
            setProgramId(
              e.target.value
            )
          }
          required
          disabled={
            Boolean(gallery)
          }
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-700 disabled:cursor-not-allowed disabled:bg-slate-100"
        >
          <option value="">
            Pilih Program
          </option>

          {programs.map(
            (program) => (

              <option
                key={program.id}
                value={program.id}
              >
                {program.title}
              </option>

            )
          )}

        </select>

        {gallery && (
          <p className="mt-2 text-sm text-slate-500">
            Program tidak boleh ditukar ketika mengemas kini media.
          </p>
        )}
      </div>

      {/* Google Drive */}

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Pautan Google Drive
        </label>

        <input
          type="url"
          required
          value={driveUrl}
          onChange={(e) =>
            setDriveUrl(
              e.target.value
            )
          }
          placeholder="https://drive.google.com/..."
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-700"
        />
      </div>

      {/* Button */}

      <div className="flex justify-end gap-3 pt-2">

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="
            rounded-xl
            border
            border-slate-300
            bg-white
            px-5
            py-3
            font-medium
            text-slate-700
            transition
            hover:bg-slate-100
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          Batal
        </button>

        <LoadingButton
          loading={loading}
        >
          {gallery
            ? "Simpan Perubahan"
            : "Simpan"}
        </LoadingButton>

      </div>

    </form>
  );
}