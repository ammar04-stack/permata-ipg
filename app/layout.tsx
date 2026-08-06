import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PERMATA IPG",
  description: "Portal Rasmi PERMATA IPG",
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