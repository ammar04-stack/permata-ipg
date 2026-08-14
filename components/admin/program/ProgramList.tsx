import { Program } from "@/lib/types/program";

import ProgramItem from "./ProgramItem";
import EmptyState from "@/components/admin/common/EmptyState";

interface Props {
  programs: Program[];
  onEdit: (program: Program) => void;
  onDelete: (program: Program) => void;
}

export default function ProgramList({
  programs,
  onEdit,
  onDelete,
}: Props) {
  if (programs.length === 0) {
    return (
      <EmptyState
        title="Tiada Program"
        description="Klik 'Tambah Program' untuk mencipta program baharu."
      />
    );
  }

  return (
    <div className="space-y-5">
      {programs.map((program) => (
        <ProgramItem
          key={program.id}
          program={program}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}