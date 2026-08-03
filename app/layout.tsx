import Navbar from "@/components/layout/Navbar";
import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PERMATA IPG | Persatuan Mahasiswa Anak Terengganu IPG",
  description:
    "Portal Rasmi Persatuan Mahasiswa Anak Terengganu Institut Pendidikan Guru Kampus Dato' Razali Ismail.",
  keywords: [
    "PERMATA IPG",
    "IPGKDRI",
    "Terengganu",
    "Mahasiswa",
    "Institut Pendidikan Guru",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms">
      <body
       className={`${poppins.variable} ${inter.variable} min-h-screen bg-black text-white antialiased`}
>
       <Navbar />

       {children}

        <Footer />
      </body>
    </html>
  );
}
