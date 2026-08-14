"use client";

import { useState } from "react";

import BasicInfo from "./fields/BasicInfo";
import PortfolioTasks from "./fields/PortfolioTasks";
import AmtImages from "./fields/AmtImages";
import ExcoGallery from "./fields/ExcoGallery";

import LoadingButton from "@/components/admin/common/LoadingButton";

import {
  createCommittee,
  updateCommittee,
} from "@/lib/services/committee.service";

import { Committee } from "@/lib/types/committee";

interface Props {
  committee?: Committee | null;
  onClose: () => void;
}

type CommitteeGroup = "AMT" | "EXCO";

// =====================================================
// NORMALISE ARRAY STRING
// =====================================================

function normalizeStringArray(
  value: unknown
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

export default function CommitteeForm({
  committee,
  onClose,
}: Props) {

  // =====================================================
  // STATE
  // =====================================================

  const [loading, setLoading] =
    useState(false);

  const [groupName, setGroupName] =
    useState<CommitteeGroup>(
      committee?.group_name ?? "AMT"
    );

  const [name, setName] =
    useState(
      committee?.name ?? ""
    );

  const [position, setPosition] =
    useState(
      committee?.position ?? ""
    );

  const [portfolio, setPortfolio] =
    useState(
      committee?.portfolio ?? ""
    );

  const [quote, setQuote] =
    useState(
      committee?.quote ?? ""
    );

  // =====================================================
  // THUMBNAIL
  // =====================================================

  const [image, setImage] =
    useState(
      committee?.image ?? ""
    );

  // =====================================================
  // AMT IMAGES
  // =====================================================

  const [frontImage, setFrontImage] =
    useState(
      committee?.front_image ?? ""
    );

  const [backImage, setBackImage] =
    useState(
      committee?.back_image ?? ""
    );

  // =====================================================
  // TUGASAN
  // =====================================================

  const [tasks, setTasks] =
    useState<string[]>(() =>
      normalizeStringArray(
        committee?.tasks
      )
    );

  // =====================================================
  // EXCO GALLERY
  // =====================================================

  const [images, setImages] =
    useState<string[]>(() =>
      normalizeStringArray(
        committee?.images
      )
    );

  // =====================================================
  // SUBMIT
  // =====================================================

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!name.trim()) {
      alert("Nama diperlukan.");
      return;
    }

    if (!position.trim()) {
      alert("Jawatan diperlukan.");
      return;
    }

    setLoading(true);

    const payload: Partial<Committee> = {
      group_name: groupName,

      name: name.trim(),

      position: position.trim(),

      portfolio: portfolio.trim(),

      quote: quote.trim(),

      image,

      front_image: frontImage,

      back_image: backImage,

      tasks,

      images,
    };

    try {
      if (committee) {
        await updateCommittee(
          committee.id,
          payload
        );
      } else {
        await createCommittee(
          payload
        );
      }

      onClose();
    } catch (error) {
      console.error(
        "Gagal menyimpan jawatankuasa:",
        error
      );

      alert(
        "Ralat ketika menyimpan data."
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
      className="space-y-10"
    >

      {/* =================================================
          MAKLUMAT ASAS
      ================================================= */}

      <BasicInfo
        groupName={groupName}
        setGroupName={setGroupName}
        name={name}
        setName={setName}
        position={position}
        setPosition={setPosition}
        portfolio={portfolio}
        setPortfolio={setPortfolio}
        quote={quote}
        setQuote={setQuote}
      />

      {/* =================================================
          AMT
      ================================================= */}

      {groupName === "AMT" && (
        <div className="rounded-2xl border border-slate-200 p-6">

          <h2 className="mb-6 text-xl font-semibold text-slate-800">
            Gambar Ahli Majlis Tertinggi
          </h2>

          <AmtImages
            image={image}
            setImage={setImage}
            frontImage={frontImage}
            setFrontImage={setFrontImage}
            backImage={backImage}
            setBackImage={setBackImage}
          />

        </div>
      )}

      {/* =================================================
          EXCO
      ================================================= */}

      {groupName === "EXCO" && (
        <div className="rounded-2xl border border-slate-200 p-6">

          <h2 className="mb-6 text-xl font-semibold text-slate-800">
            Galeri Exco
          </h2>

          <ExcoGallery
            images={images}
            setImages={setImages}
          />

        </div>
      )}

      {/* =================================================
          PORTFOLIO TUGAS
      ================================================= */}

      <div className="rounded-2xl text-black border border-slate-200 p-6">

        <h2 className="mb-6 text-xl font-semibold text-slate-800">
          Portfolio Tugas
        </h2>

        <PortfolioTasks
          tasks={tasks}
          setTasks={setTasks}
        />

      </div>

      {/* =================================================
          BUTTON
      ================================================= */}

      <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">

        <button
          type="button"
          onClick={onClose}
          className="
            text-black
            rounded-xl
            border
            border-slate-300
            px-6
            py-3
            font-medium
            transition
            hover:bg-slate-100
          "
        >
          Batal
        </button>

        <LoadingButton
          loading={loading}
        >
          {committee
            ? "Kemaskini Ahli"
            : "Tambah Ahli"}
        </LoadingButton>

      </div>

    </form>
  );
}