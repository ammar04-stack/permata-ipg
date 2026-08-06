import Image from "next/image";
import Link from "next/link";
import { getFeaturedProgram } from "@/lib/services/program.service";
import Container from '@/components/common/Container';
import Card from "../common/Card";
import SectionTitle from "../common/SectionTitle";

export default async function FeaturedProgram() {
  const featured = await getFeaturedProgram();

  if (!featured) return null;

  return (
    <section className="bg-slate-950 py-20">
      <Container>

        <SectionTitle
  subtitle="Program Pilihan"
  title={featured.title}
  description="Program utama yang sedang diketengahkan oleh PERMATA IPG."
/>

        <Card>

          <div className="grid lg:grid-cols-2">

            {/* Gambar */}

            <div className="relative h-[420px]">

              <Image
                src={featured.cover}
                alt={featured.title}
                fill
                sizes="50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />

            </div>

            {/* Maklumat */}

            <div className="flex flex-col justify-center p-10">

              <span className="mb-4 inline-block rounded-full bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-400">
                {featured.category}
              </span>

              <h3 className="text-4xl font-bold text-white">
                {featured.title}
              </h3>

              <p className="mt-6 leading-8 text-gray-300">
                {featured.description}
              </p>

              <div className="mt-8 space-y-2 text-gray-400">
                <p>📅 {featured.date}</p>
                <p>📍 {featured.location}</p>
              </div>

              <Link
                href={`/program/${featured.slug}`}
                className="mt-10 inline-flex w-fit rounded-xl bg-teal-500 px-8 py-4 font-semibold text-white transition hover:bg-teal-600"
              >
                Lihat Program →
              </Link>

            </div>

          </div>

        </Card>

      </Container>
    </section>
  );
}