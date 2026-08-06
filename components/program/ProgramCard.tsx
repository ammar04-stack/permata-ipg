import Image from "next/image";
import Link from "next/link";
import { Program } from "@/lib/types/program";

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({
  program,
}: ProgramCardProps) {
  return (
    <Link
      href={`/program/${program.slug}`}
      className="group block"
    >
      <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-teal-500/20">

        <div className="relative h-64 overflow-hidden">

          <Image
            src={program.cover}
            alt={program.title}
            fill
            sizes="400px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />

        </div>

        <div className="p-6">

          <span className="rounded-full bg-teal-500/10 px-3 py-1 text-sm text-teal-400">
            {program.category}
          </span>

          <h3 className="mt-5 text-2xl font-bold text-white">
            {program.title}
          </h3>

          <p className="mt-4 line-clamp-3 leading-7 text-gray-300">
            {program.description}
          </p>

          <div className="mt-6 text-sm text-gray-400">

            <p>📅 {program.date}</p>

            <p>📍 {program.location}</p>

          </div>

        </div>

      </div>
    </Link>
  );
}