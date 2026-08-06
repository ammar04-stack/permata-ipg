import GalleryHero from "@/components/gallery/GalleryHero";
import AlbumCard from "@/components/gallery/AlbumCard";
import Container from "@/components/common/Container";
import { galleryAlbums } from "@/data/gallery";

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />

      <section className="bg-slate-950 py-24">

        <Container>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {galleryAlbums.map((album) => (
              <AlbumCard
                key={album.slug}
                album={album}
              />
            ))}

          </div>

        </Container>

      </section>
    </>
  );
}