import { notFound } from "next/navigation";
import Image from "next/image";

import {
  getProgram,
} from "@/lib/services/program.service";

import {
  getGalleryByProgram,
} from "@/lib/services/gallery.service";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const program = await getProgram(slug);

  if (!program) {
    return {
      title: "Program Tidak Ditemui | PERMATA IPG",
      description: "Maklumat program tidak ditemui.",
    };
  }

  const programUrl = `https://permata-ipg.vercel.app/program/${program.slug}`;

  return {
    title: program.title,

    description:
      program.description ||
      `Maklumat program ${program.title} anjuran PERMATA IPG.`,

    alternates: {
      canonical: programUrl,
    },

    openGraph: {
      title: program.title,

      description:
        program.description ||
        `Maklumat program ${program.title} anjuran PERMATA IPG.`,

      url: programUrl,

      siteName: "PERMATA IPG",

      locale: "ms_MY",

      type: "article",

      images: [
        {
          url: program.cover,
          alt: program.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: program.title,

      description:
        program.description ||
        `Maklumat program ${program.title} anjuran PERMATA IPG.`,

      images: [program.cover],
    },
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const program =
    await getProgram(slug);

  if (!program) {
    notFound();
  }

  // =====================================================
  // GALLERY
  // =====================================================

  const gallery =
    await getGalleryByProgram(
      program.id
    );

  return (
    <main className="bg-slate-950">

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      {/* ================================================= */}
{/* HERO */}
{/* ================================================= */}

<section className="relative min-h-[580px] overflow-hidden">

  {/* GAMBAR */}

  <Image
    src={program.cover}
    alt={program.title}
    fill
    priority
    sizes="100vw"
    className="object-cover"
  />


  {/* OVERLAY */}

  <div className="absolute inset-0 bg-black/60" />

  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />


{/* ================================================= */}
{/* KANDUNGAN HERO */}
{/* ================================================= */}

<div className="absolute left-6 top-1/2 -translate-y-1/2 md:left-8 lg:left-12 xl:left-16">

  <div
    className="
      w-full
      px-6
      sm:px-8
      md:px-12
      lg:pl-[140px]
      lg:pr-16
      xl:pl-[160px]
      xl:pr-20
    "
  >

    <div className="max-w-[1200px]">

      {/* KATEGORI */}

      <span
        className="
          inline-flex
          rounded-full
          bg-teal-500/20
          px-4
          py-2
          font-medium
          text-teal-300
          backdrop-blur-sm
        "
      >
        {program.category}
      </span>


      {/* TAJUK */}

      <h1
        className="
          mt-6
          max-w-[1150px]
          text-4xl
          font-bold
          leading-[1.1]
          text-white
          md:text-5xl
          lg:text-6xl
        "
      >
        {program.title}
      </h1>


      {/* MAKLUMAT */}

      <div className="mt-7 space-y-3">

        <p className="text-lg text-gray-200">
          📅 {program.date}
        </p>

        <p className="text-lg text-gray-200">
          📍 {program.location}
        </p>

      </div>

    </div>

  </div>

</div>

</section>


      {/* ================================================= */}
      {/* PENGENALAN PROGRAM */}
      {/* ================================================= */}

      <section className="bg-slate-950 px-6 py-24 lg:px-12 ">

        <div className="mx-auto w-full max-w-8xl">

          <div
  className="
    min-h-[380px]
    rounded-3xl
    bg-slate-900/60
    px-10
    py-12
    lg:min-h-[420px]
    lg:px-16
    lg:py-16
  "
>

            {/* Tajuk */}

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-teal-400">
              Mengenai Program
            </p>

            <h2 className="mt-3 text-4xl font-bold text-white">
              Pengenalan Program
            </h2>


            {/* Penerangan */}

            <p
              className="
                mt-7
                max-w-4xl
                text-lg
                leading-9
                text-gray-300
              "
            >
              {program.description}
            </p>


            {/* =========================================== */}
            {/* GALLERY BUTTON */}
            {/* =========================================== */}

            {gallery?.drive_url && (

              <div className="mt-10">

                <a
                  href={gallery.drive_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-3
                    rounded-xl
                    bg-teal-500
                    px-7
                    py-4
                    font-semibold
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-teal-400
                    hover:shadow-xl
                    hover:shadow-teal-500/20
                  "
                >
                  <span className="text-xl">
                    🖼️
                  </span>

                  Lihat Galeri Program

                  <span>
                    →
                  </span>

                </a>

              </div>

            )}

          </div>

        </div>

      </section>

    </main>
  );
}