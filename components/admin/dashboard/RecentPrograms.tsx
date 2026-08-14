import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

import { Program } from "@/lib/types/program";

interface Props {
  programs: Program[];
}

export default function RecentPrograms({
  programs,
}: Props) {

  const recentPrograms = programs.slice(0, 5);

  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
      "
    >

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

        <div>

          <h2 className="text-xl font-bold text-slate-800">
            Program Terkini
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Lima program yang terkini.
          </p>

        </div>

        <Link
          href="/admin/program"
          className="
            inline-flex
            items-center
            gap-2
            text-sm
            font-medium
            text-teal-600
            transition
            hover:text-teal-700
          "
        >
          Lihat Semua

          <ArrowRight size={16} />

        </Link>

      </div>

      {/* =========================
          LIST
      ========================= */}

      {recentPrograms.length === 0 ? (

        <div className="px-6 py-12 text-center">

          <p className="font-medium text-slate-600">
            Tiada program.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Program yang ditambah akan dipaparkan di sini.
          </p>

        </div>

      ) : (

        <div className="divide-y divide-slate-100">

          {recentPrograms.map((program) => (

            <div
              key={program.id}
              className="
                flex
                items-center
                justify-between
                gap-6
                px-6
                py-5
                transition
                hover:bg-slate-50
              "
            >

              {/* INFO */}

              <div className="min-w-0">

                <h3 className="truncate font-semibold text-slate-800">
                  {program.title}
                </h3>

                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">

                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={15} />
                    {program.date}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} />
                    {program.location}
                  </span>

                </div>

              </div>

              {/* CATEGORY */}

              <span
                className="
                  hidden
                  shrink-0
                  rounded-full
                  bg-teal-100
                  px-3
                  py-1
                  text-xs
                  font-semibold
                  text-teal-700
                  sm:inline-flex
                "
              >
                {program.category}
              </span>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}