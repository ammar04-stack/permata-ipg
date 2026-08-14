import Image from "next/image";
import Link from "next/link";

import {
  getFeaturedProgram,
} from "@/lib/services/program.service";

export default async function FeaturedProgram() {
  const featured =
    await getFeaturedProgram();

  if (!featured) {
    return null;
  }

  return (
    <section className="bg-slate-950 py-20">

      {/* ====================================== */}
      {/* TAJUK FEATURED PROGRAM */}
      {/* ====================================== */}

      <div className="flex w-full justify-center px-6">

        <div className="w-full max-w-6xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-teal-400">
            Program Pilihan
          </p>

          <h2 className="mx-auto mt-5 max-w-6xl text-4xl font-bold leading-tight text-white md:text-5xl">
            {featured.title}
          </h2>

          <div className="mt-6 flex w-full justify-center">
  <p className="w-full max-w-3xl text-center text-lg leading-8 text-gray-300">
    Program utama yang sedang diketengahkan oleh PERMATA IPG.
  </p>
</div>

        </div>

      </div>


      {/* ====================================== */}
      {/* FEATURED CARD */}
      {/* ====================================== */}

      <div className="mx-auto mt-12 w-full max-w-7xl px-6 lg:px-8">

        <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-xl">

          <div className="grid gap-8 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-12">

            {/* ================================== */}
            {/* GAMBAR */}
            {/* ================================== */}

            <div className="flex items-center justify-center bg-slate-950 p-8">

              <div className="relative h-[500px] w-full max-w-[360px] overflow-hidden rounded-3xl">

                <Image
                  src={featured.cover}
                  alt={featured.title}
                  fill
                  sizes="360px"
                  className="object-cover"
                />

              </div>

            </div>


          {/* ================================== */}
{/* MAKLUMAT PROGRAM */}
{/* ================================== */}

<div
  className="
    flex
    flex-col
    justify-center
    rounded-3xl
    bg-slate-900
    p-10
    lg:p-12
  "
>

  {/* CATEGORY */}

  <span className="inline-flex w-fit rounded-full bg-teal-500/10 px-4 py-2 text-sm font-semibold text-teal-400">
    {featured.category}
  </span>


  {/* TAJUK */}

  <h3 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-white lg:text-4xl">
    {featured.title}
  </h3>


  {/* DESCRIPTION */}

  <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">
    {featured.description}
  </p>


  {/* GARIS */}

  <div className="my-7 h-px w-full bg-slate-700" />


  {/* TARIKH & LOKASI */}

  <div className="space-y-4 text-lg text-gray-400">

    <div className="flex items-center gap-4">

      <span className="text-xl">
        📅
      </span>

      <span>
        {featured.date}
      </span>

    </div>


    <div className="flex items-center gap-4">

      <span className="text-xl">
        📍
      </span>

      <span>
        {featured.location}
      </span>

    </div>

  </div>


  {/* BUTTON */}

  <Link
    href={`/program/${featured.slug}`}
    className="
      mt-9
      inline-flex
      w-fit
      items-center
      justify-center
      rounded-xl
      bg-teal-500
      px-7
      py-3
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

          </div>

        </div>

      </div>

    </section>
  );
}