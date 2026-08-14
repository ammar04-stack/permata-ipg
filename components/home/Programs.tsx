"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { getPrograms } from "@/lib/services/program.service";
import { Program } from "@/lib/types/program";

export default function Programs() {
  // =====================================================
  // STATE
  // =====================================================

  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // LOAD PROGRAM
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    async function loadPrograms() {
      try {
        const data = await getPrograms();

        if (!cancelled) {
          setPrograms(data);
          setLoading(false);
        }
      } catch (error) {
        console.error(
          "Gagal mendapatkan program:",
          error
        );

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPrograms();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // ASINGKAN PROGRAM
  // =====================================================

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const upcomingPrograms = programs.filter(
    (program) => {
      const programDate = new Date(program.date);

      programDate.setHours(0, 0, 0, 0);

      return programDate >= today;
    }
  );

  const latestPrograms = programs
    .filter((program) => {
      const programDate = new Date(program.date);

      programDate.setHours(0, 0, 0, 0);

      return programDate < today;
    })
    .slice(0, 3);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <section className="bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[4px] text-teal-500">
              PERMATA IPG
            </p>

            <h2 className="mt-3 text-4xl font-bold text-white">
              Program & Aktiviti
            </h2>

            <p className="mt-4 text-slate-400">
              Sedang memuatkan program...
            </p>

          </div>

        </div>
      </section>
    );
  }

  // =====================================================
  // PAPARAN
  // =====================================================

  return (
    <section
      className={`
        bg-black
        pt-24
        ${
          upcomingPrograms.length === 0
            ? "pb-36 lg:pb-44"
            : "pb-24 lg:pb-32"
        }
      `}
    >

      <div className="mx-auto max-w-7xl px-6">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="mb-14 max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[4px] text-teal-500">
            Aktiviti PERMATA IPG
          </p>

          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Program & Aktiviti
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Ikuti perkembangan program, aktiviti dan
            penglibatan PERMATA IPG bersama mahasiswa
            serta masyarakat.
          </p>

        </div>

        {/* ================================================= */}
        {/* PROGRAM TERKINI */}
        {/* ================================================= */}

        <div>

          <div className="mb-7 flex items-end justify-between">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[3px] text-teal-500">
                Aktiviti Terkini
              </p>

              <h3 className="mt-2 text-3xl font-bold text-white">
                Program Terkini
              </h3>

            </div>

          </div>

          {latestPrograms.length === 0 ? (

            <div className="rounded-3xl border border-dashed border-slate-600 p-10 text-center">

              <p className="text-slate-300">
                Tiada program terkini.
              </p>

            </div>

          ) : (

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {latestPrograms.map((program) => (

                <article
                  key={program.id}
                  className="
                    group
                    overflow-hidden
                    rounded-3xl
                    border
                    border-teal-500
                    bg-[#06131A]
                    shadow-sm
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                    hover:shadow-teal-500/10
                  "
                >

                  {/* GAMBAR */}

                  <div className="relative h-56 overflow-hidden bg-slate-900">

                    {program.cover ? (

                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={program.cover}
                        alt={program.title}
                        className="
                          h-full
                          w-full
                          object-cover
                          transition
                          duration-500
                          group-hover:scale-105
                        "
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center text-sm text-slate-500">
                        Tiada gambar
                      </div>

                    )}

                  </div>

                  {/* KANDUNGAN */}

                  <div className="p-6">

                    <div className="mb-4 flex items-center justify-between gap-3">

                      <span className="rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-white">
                        {program.category}
                      </span>

                      <span className="text-xs text-slate-400">
                        {program.date}
                      </span>

                    </div>

                    <h4 className="text-xl font-bold leading-7 text-white">
                      {program.title}
                    </h4>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">
                      {program.description}
                    </p>

                    <p className="mt-5 text-sm font-medium text-slate-300">
                      📍 {program.location}
                    </p>

                    <Link
                      href={`/program/${program.slug}`}
                      className="
                        mt-6
                        inline-flex
                        items-center
                        rounded-xl
                        bg-teal-500
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-teal-600
                      "
                    >
                      Lihat Program

                      <span className="ml-2">
                        →
                      </span>

                    </Link>

                  </div>

                </article>

              ))}

            </div>

          )}

        </div>

        {/* ================================================= */}
        {/* UPCOMING PROGRAM */}
        {/* ================================================= */}

        <div className="mt-24">

          <div className="mb-7">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-teal-500">
              Akan Datang
            </p>

            <h3 className="mt-2 text-3xl font-bold text-white">
              Upcoming Program
            </h3>

          </div>

          {upcomingPrograms.length === 0 ? (

            /* ============================================= */
            /* EMPTY STATE */
            /* ============================================= */

            <div
              className="
                rounded-3xl
                border
                border-dashed
                border-slate-600
                px-8
                py-10
                text-center
              "
            >

              <p className="text-base text-slate-300">
                Tiada program akan datang buat masa ini.
              </p>

            </div>

          ) : (

            /* ============================================= */
            /* UPCOMING CARDS */
            /* ============================================= */

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {upcomingPrograms.map((program) => (

                <article
                  key={program.id}
                  className="
                    group
                    overflow-hidden
                    rounded-3xl
                    border
                    border-teal-500
                    bg-[#06131A]
                    shadow-sm
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                    hover:shadow-teal-500/10
                  "
                >

                  {/* GAMBAR */}

                  <div className="relative h-56 overflow-hidden bg-slate-900">

                    {program.cover ? (

                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={program.cover}
                        alt={program.title}
                        className="
                          h-full
                          w-full
                          object-cover
                          transition
                          duration-500
                          group-hover:scale-105
                        "
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center text-sm text-slate-500">
                        Tiada gambar
                      </div>

                    )}

                  </div>

                  {/* KANDUNGAN */}

                  <div className="p-6">

                    <div className="mb-4 flex items-center justify-between gap-3">

                      <span className="rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-white">
                        {program.category}
                      </span>

                      <span className="text-xs font-semibold text-teal-400">
                        {program.date}
                      </span>

                    </div>

                    <h4 className="text-xl font-bold leading-7 text-white">
                      {program.title}
                    </h4>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">
                      {program.description}
                    </p>

                    <p className="mt-5 text-sm font-medium text-slate-300">
                      📍 {program.location}
                    </p>

                  </div>

                </article>

              ))}

            </div>

          )}

        </div>

      </div>

    </section>
  );
}