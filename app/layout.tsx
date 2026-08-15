import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://permata-ipg.vercel.app"
  ),

  title: {
    default: "PERMATA IPG | Portal Rasmi",
    template: "%s | PERMATA IPG",
  },

  description:
    "Portal Rasmi Persatuan Mahasiswa Anak Terengganu Institut Pendidikan Guru (PERMATA IPG), Institut Pendidikan Guru Kampus Dato' Razali Ismail.",

  keywords: [
    "PERMATA IPG",
    "Persatuan Mahasiswa Anak Terengganu",
    "IPG",
    "IPGKDRI",
    "Institut Pendidikan Guru",
    "Dato Razali Ismail",
    "Mahasiswa Terengganu",
  ],

  authors: [
    {
      name: "PERMATA IPG",
    },
  ],

  creator: "PERMATA IPG",
  publisher: "PERMATA IPG",

  openGraph: {
    title: "PERMATA IPG | Portal Rasmi",
    description:
      "Portal Rasmi Persatuan Mahasiswa Anak Terengganu Institut Pendidikan Guru.",
    url: "https://permata-ipg.vercel.app",
    siteName: "PERMATA IPG",
    locale: "ms_MY",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "PERMATA IPG | Portal Rasmi",
    description:
      "Portal Rasmi Persatuan Mahasiswa Anak Terengganu Institut Pendidikan Guru.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}