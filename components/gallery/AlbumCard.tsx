import Image from "next/image";
import Link from "next/link";
import { GalleryAlbum } from "@/data/gallery";

interface Props {
  album: GalleryAlbum;
}

export default function AlbumCard({ album }: Props) {
  return (
    <Link
      href={`/media/galeri/${album.slug}`}
      className="group block"
    >
      <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-teal-500/20">

        <div className="relative h-72 overflow-hidden">

          <Image
            src={album.cover}
            alt={album.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-110"
          />

        </div>

        <div className="p-6">

          <h3 className="text-2xl font-bold text-white">
            {album.title}
          </h3>

          <p className="mt-3 text-gray-400">
            📅 {album.date}
          </p>

          <p className="mt-2 text-teal-400">
            {album.total} Gambar
          </p>

        </div>

      </div>
    </Link>
  );
}