import Link from "next/link";
import Image from "next/image";
import { programs } from "@/data/programs";

interface RelatedProgramsProps {
  related: string[];
}

export default function RelatedPrograms({
  related,
}: RelatedProgramsProps) {

  const relatedPrograms = programs.filter((program) =>
    related.includes(program.slug)
  );

  if (relatedPrograms.length === 0) return null;

  return (
    <section className="bg-slate-900 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold text-white">
          Program Berkaitan
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {relatedPrograms.map((program) => (

            <Link
              key={program.slug}
              href={`/program/${program.slug}`}
              className="group overflow-hidden rounded-3xl bg-slate-800 shadow-xl transition hover:-translate-y-2"
            >

              <div className="relative h-60">

                <Image
                  src={program.cover}
                  alt={program.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

              </div>

              <div className="p-6">

                <h3 className="text-xl font-bold text-white">
                  {program.title}
                </h3>

                <p className="mt-3 line-clamp-2 text-gray-300">
                  {program.description}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}