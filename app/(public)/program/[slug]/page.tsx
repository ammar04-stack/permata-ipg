import { notFound } from "next/navigation";
import Image from "next/image";
import { getProgram } from "@/lib/services/program.service";
import RelatedPrograms from "@/components/program/RelatedPrograms";

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const program = await getProgram(slug);

if (!program) {
  notFound();
}

  return (
    <>

      {/* Hero */}
      <section className="relative h-[500px]">

        <Image
          src={program.cover}
          alt={program.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex items-center">

          <div className="mx-auto max-w-7xl px-6">

            <span className="rounded-full bg-teal-500/20 px-4 py-2 text-teal-300">
              {program.category}
            </span>

            <h1 className="mt-6 text-5xl font-bold text-white">
              {program.title}
            </h1>

            <p className="mt-5 text-lg text-gray-200">
              📅 {program.date}
            </p>

            <p className="mt-2 text-lg text-gray-200">
              📍 {program.location}
            </p>

          </div>

        </div>

      </section>

      {/* Pengenalan */}

      <section className="bg-slate-950 py-24">

        <div className="mx-auto max-w-5xl px-6">

          <h2 className="text-4xl font-bold text-white">
            Pengenalan Program
          </h2>

          <p className="mt-8 leading-9 text-gray-300">
            {program.description}
          </p>

        </div>

      </section>

    </>
  );
}