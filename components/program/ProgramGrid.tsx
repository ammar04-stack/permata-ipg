import { getPrograms } from "@/lib/services/program.service";

import Container from "@/components/common/Container";
import ProgramCard from "./ProgramCard";

export default async function ProgramGrid() {
  const programs = await getPrograms();

  return (
    <section className="bg-slate-950 py-24">

      {/* ================================================= */}
      {/* TAJUK */}
      {/* ================================================= */}

      <div className="flex w-full justify-center px-6">

        <div className="w-full max-w-5xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-teal-400">
            Program
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Semua Program
          </h2>

          <div className="mt-5 flex w-full justify-center">

            <p className="w-full max-w-3xl text-center text-lg leading-8 text-gray-300">
              Ikuti pelbagai program dan aktiviti yang telah dianjurkan oleh
              PERMATA IPG.
            </p>

          </div>

        </div>

      </div>

      {/* ================================================= */}
      {/* PROGRAM GRID */}
      {/* ================================================= */}

      <div className="mt-16">

        <Container>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {programs.map((program) => (
              <ProgramCard
                key={program.slug}
                program={program}
              />
            ))}

          </div>

        </Container>

      </div>

    </section>
  );
}