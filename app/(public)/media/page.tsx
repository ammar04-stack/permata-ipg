import Link from "next/link";

import { getGallery } from "@/lib/services/gallery.service";
import { getPrograms } from "@/lib/services/program.service";

import {
  ExternalLink,
  FolderOpen,
} from "lucide-react";

export default async function MediaPage() {
  const [galleries, programs] = await Promise.all([
    getGallery(),
    getPrograms(),
  ]);

  const mediaItems = galleries
    .map((gallery) => {
      const program = programs.find(
        (item) => item.id === gallery.program_id
      );

      if (!program) {
        return null;
      }

      return {
        gallery,
        program,
      };
    })
    .filter(
      (
        item
      ): item is NonNullable<typeof item> =>
        item !== null
    );

  return (
    <main className="min-h-screen bg-slate-950">

      {/* ================================================= */}
      {/* SPACER UNTUK NAVBAR FIXED */}
      {/* ================================================= */}

      <div
        className="h-20"
        aria-hidden="true"
      />


      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="border-b border-slate-800 bg-slate-950">

        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-24">

          <div className="max-w-4xl">

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-teal-400">
              Media
            </p>

            <h1 className="mt-4 text-5xl font-bold leading-tight text-white lg:text-6xl">
              Galeri Program
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
              Himpunan gambar dan kenangan daripada program serta
              aktiviti PERMATA IPG.
            </p>

          </div>

        </div>

      </section>


      {/* ================================================= */}
      {/* MEDIA LIST */}
      {/* ================================================= */}

      <section className="py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          {mediaItems.length === 0 ? (

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-16 text-center">

              <FolderOpen
                size={48}
                className="mx-auto text-slate-600"
              />

              <h2 className="mt-6 text-2xl font-bold text-white">
                Tiada Galeri
              </h2>

              <p className="mt-3 text-slate-400">
                Galeri program akan dipaparkan di sini.
              </p>

            </div>

          ) : (

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {mediaItems.map(
                ({
                  gallery,
                  program,
                }) => (

                  <article
                    key={gallery.id}
                    className="
                      group
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-800
                      bg-slate-900
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-teal-500/40
                      hover:shadow-xl
                      hover:shadow-teal-500/10
                    "
                  >

                    {/* ===================================== */}
                    {/* COVER */}
                    {/* ===================================== */}

                    <div className="relative h-56 overflow-hidden">

                      <img
                        src={program.cover}
                        alt={program.title}
                        className="
                          h-full
                          w-full
                          object-cover
                          transition-transform
                          duration-500
                          group-hover:scale-105
                        "
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                      <div className="absolute bottom-4 left-4">

                        <span className="rounded-full bg-teal-500/90 px-3 py-1 text-xs font-semibold text-white">
                          {program.category}
                        </span>

                      </div>

                    </div>


                    {/* ===================================== */}
                    {/* CONTENT */}
                    {/* ===================================== */}

                    <div className="p-6">

                      <h2 className="text-xl font-bold leading-7 text-white">
                        {program.title}
                      </h2>

                      <p className="mt-3 text-sm text-slate-400">
                        📅 {program.date}
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        📍 {program.location}
                      </p>

                      <div className="mt-6 flex gap-3">

                        {/* GALERI */}

                        <a
                          href={gallery.drive_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex
                            flex-1
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-teal-500
                            px-4
                            py-3
                            text-sm
                            font-semibold
                            text-white
                            transition
                            hover:bg-teal-600
                          "
                        >

                          <ExternalLink size={17} />

                          Lihat Galeri

                        </a>


                        {/* PROGRAM */}

                        <Link
                          href={`/program/${program.slug}`}
                          className="
                            rounded-xl
                            border
                            border-slate-700
                            px-4
                            py-3
                            text-sm
                            font-medium
                            text-slate-300
                            transition
                            hover:border-teal-500
                            hover:text-teal-400
                          "
                        >
                          Program
                        </Link>

                      </div>

                    </div>

                  </article>

                )
              )}

            </div>

          )}

        </div>

      </section>

    </main>
  );
}