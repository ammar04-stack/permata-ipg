"use client";

import { useEffect, useState } from "react";

import ProgramItem from "./ProgramItem";

import { Program } from "@/lib/types/program";
import { getPrograms } from "@/lib/services/program.service";

interface Props {
  onEdit: (program: Program) => void;
  onDelete: (program: Program) => void;
}

export default function ProgramList({
  onEdit,
  onDelete,
}: Props) {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    async function loadPrograms() {
      const data = await getPrograms();
      setPrograms(data);
    }

    loadPrograms();
  }, []);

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