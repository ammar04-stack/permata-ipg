export interface Program {
  slug: string;
  title: string;
  category: string;
  date: string;
  location: string;
  cover: string;
  description: string;
  featured: boolean;
  status: "completed" | "upcoming";
  related : string[];
}

export const programs: Program[] = [
  {
    slug: "iftar-jamaie-permata-ipg",
    title: "Iftar Jamaie PERMATA IPG bersama YB DUN Sura",
    category: "Sosial",
    date: "11 Mac 2026",
    location: "Nelang Cafe, Kuala Nerus",
    cover: "/images/program/program-1.JPG",
    description:
      "Program Iftar Jamaie PERMATA IPG bersama YB DUN Sura diadakan bagi mengeratkan hubungan silaturahim antara warga PERMATA IPG dan platform perbincangan bersama YB Ayah Angkat",
    featured: true,
    status: "completed",
    related : [
      "iftar-jamaie-permata-kebangsaan"
    ]
  },

  {
    slug: "iftar-jamaie-permata-kebangsaan",
    title: "Iftar Jamaie PERMATA Kebangsaan bersama YB Menteri Besar Terengganu",
    category: "Sosial",
    date: "12 Mac 2026",
    location: "Pulau Duyong, Kuala Terengganu",
    cover: "/images/program/program-2.jpg",
    description:
      "Program Iftar Jamaie PERMATA Kebangsaan bersama YB Menteri Besar Terengganu diadakan bagi mengeratkan hubungan silaturahim antara warga PERMATA Kebangsaan dan platform perbincangan bersama YB Menteri Besar.",
    featured: false,
    status: "completed",
    related : [
      "iftar-jamaie-permata-ipg"
    ]
  },
];