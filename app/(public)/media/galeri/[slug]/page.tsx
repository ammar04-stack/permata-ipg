import { notFound } from "next/navigation";
import Image from "next/image";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import Container from "@/components/common/Container";
import { galleryAlbums } from "@/data/gallery";

export default async function GalleryAlbumPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const album = galleryAlbums.find(
    (item) => item.slug === slug
  );

  if (!album) {
    notFound();
  }

  return (
    <>
      {/* HERO */}

      <section className="relative h-[500px] overflow-hidden">

        <Image
          src={album.cover}
          alt={album.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 flex items-center">

          <Container>

            <span className="rounded-full bg-teal-500/20 px-4 py-2 text-teal-300">
              Album Galeri
            </span>

            <h1 className="mt-6 max-w-4xl text-5xl font-bold text-white md:text-6xl">
              {album.title}
            </h1>

            <div className="mt-8 flex flex-wrap gap-8 text-lg text-gray-200">

              <p>📅 {album.date}</p>

              <p>🖼️ {album.total} Gambar</p>

            </div>

          </Container>

        </div>

      </section>

      {/* GRID */}

      <section className="bg-slate-950 py-24">

        <Container>

          <GalleryGrid
           title={album.title}
           images={album.images}
          />

        </Container>

      </section>
    </>
  );
}