import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/Container";
import { programs } from "@/data/programs";

export default function UpcomingProgram() {
  const upcoming = programs.find(
    (program) => program.status === "upcoming"
  );

  if (!upcoming) {
    return (
      <section className="bg-slate-950 py-24">
        <Container>

          <div className="text-center">

            <p className="uppercase tracking-[0.3em] text-teal-400">
              Program Akan Datang
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white">
              Tiada Program Akan Datang
            </h2>

            <p className="mt-6 text-gray-400">
              Nantikan pengumuman program baharu daripada PERMATA IPG.
            </p>

          </div>

        </Container>
      </section>
    );
  }

  return (
    <section className="bg-slate-950 py-24">
      <Container>

        <div className="mb-14 text-center">

          <p className="uppercase tracking-[0.3em] text-teal-400">
            Program Akan Datang
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Sertai Program Seterusnya
          </h2>

          <p className="mt-5 text-gray-400">
            Jangan lepaskan peluang menyertai aktiviti bersama
            PERMATA IPG.
          </p>

        </div>

        <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-xl">

          <div className="grid lg:grid-cols-2">

            {/* Gambar */}

            <div className="relative h-[350px] lg:h-[500px]">

              <Image
                src={upcoming.cover}
                alt={upcoming.title}
                fill
                className="object-cover"
              />

            </div>

            {/* Maklumat */}

            <div className="flex flex-col justify-center p-10 lg:p-14">

              <span className="w-fit rounded-full bg-teal-500/10 px-4 py-2 text-sm text-teal-400">
                Akan Datang
              </span>

              <h3 className="mt-6 text-4xl font-bold text-white">
                {upcoming.title}
              </h3>

              <div className="mt-8 space-y-3 text-lg text-gray-300">

                <p>📅 {upcoming.date}</p>

                <p>📍 {upcoming.location}</p>

              </div>

              <p className="mt-8 leading-8 text-gray-300">
                {upcoming.description}
              </p>

              <Link
                href={`/program/${upcoming.slug}`}
                className="mt-10 w-fit rounded-xl bg-teal-500 px-7 py-4 font-semibold text-white transition hover:bg-teal-600"
              >
                Lihat Maklumat →
              </Link>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}