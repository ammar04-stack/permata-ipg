import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import { Program } from "@/lib/types/program";

interface Props {
  program: Program;
  onEdit: (program: Program) => void;
  onDelete: (program: Program) => void;
}

export default function ProgramItem({
  program,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="flex items-center justify-between rounded-3xl bg-white p-5 shadow-sm">

      <div className="flex items-center gap-5">

        <Image
          src={program.cover}
          alt={program.title}
          width={120}
          height={80}
          className="rounded-xl object-cover"
        />

        <div>

          <h2 className="text-xl text-black font-bold">
            {program.title}
          </h2>

          <p className="mt-1 text-slate-500">
            {program.date}
          </p>

          <span className="mt-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-sm text-teal-700">
            {program.category}
          </span>

        </div>

      </div>

      <div className="flex gap-3">

        <button
         onClick={() => onEdit(program)}
          className="rounded-xl bg-amber-400 p-3 text-white hover:bg-amber-500"
        >
          <Pencil size={18} />
        </button>

        <button
         onClick={() => onDelete(program)}
         className="rounded-xl bg-red-500 p-3 text-white transition hover:bg-red-600"
        >
        <Trash2 size={18} />
        </button>

      </div>

    </div>
  );
}