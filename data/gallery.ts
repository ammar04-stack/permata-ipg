export interface GalleryAlbum {
  slug: string;
  title: string;
  cover: string;
  date: string;
  total: number;
  images: string[];
}

export const galleryAlbums: GalleryAlbum[] = [
  {
    slug: "iftar-jamaie-permata-ipg",
    title: "Iftar Jamaie PERMATA IPG",
    cover: "/images/program/program-1.JPG",
    date: "11 Mac 2026",
    total: 6,

    images: [
      "/images/program/program-1.JPG",
      "/images/program/program-1.JPG",
      "/images/program/program-1.JPG",
      "/images/program/program-1.JPG",
      "/images/program/program-1.JPG",
      "/images/program/program-1.JPG",
    ],
  },

  {
    slug: "iftar-jamaie-permata-kebangsaan",
    title: "Iftar Jamaie PERMATA Kebangsaan",
    cover: "/images/program/program-2.jpg",
    date: "12 Mac 2026",
    total: 5,

    images: [
      "/images/program/program-2.jpg",
      "/images/program/program-2.jpg",
      "/images/program/program-2.jpg",
      "/images/program/program-2.jpg",
      "/images/program/program-2.jpg",
    ],
  },
];