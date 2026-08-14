"use client";

import { Gallery } from "@/lib/types/gallery";
import { Program } from "@/lib/types/program";

import MediaCard from "./MediaCard";
import EmptyState from "@/components/admin/common/EmptyState";

interface Props {
  galleries: Gallery[];

  programs: Program[];

  onEdit: (gallery: Gallery) => void;

  onDelete: (gallery: Gallery) => void;
}

export default function MediaList({
  galleries,
  programs,
  onEdit,
  onDelete,
}: Props) {

  if (galleries.length === 0) {

    return (

      <EmptyState
        title="Tiada Media"
        description="Klik Tambah Media untuk menambah pautan Google Drive."
      />

    );

  }

  return (

    <div className="space-y-5">

      {galleries.map((gallery) => {

        const program = programs.find(
          (item) => item.id === gallery.program_id
        );

        return (

          <MediaCard
            key={gallery.id}
            gallery={gallery}
            program={program}
            onEdit={onEdit}
            onDelete={onDelete}
          />

        );

      })}

    </div>

  );

}