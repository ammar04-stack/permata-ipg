import { site } from "@/data/site";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#031116] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Logo */}
          <div>

            <Image
              src="/images/logo/permata-logo.png"
              alt="PERMATA IPG"
              width={80}
              height={80}
            />

            <h3 className="mt-5 text-2xl font-bold">
              {site.shortName}
            </h3>

            <p className="mt-4 leading-8 text-gray-400">
              Persatuan Mahasiswa Anak Terengganu
              {site.campus}
            </p>

          </div>

          {/* Navigation */}
          <div>

            <h4 className="mb-5 text-xl font-semibold">
              Navigasi
            </h4>

            <div className="flex flex-col gap-3">

              <Link href="/">
                Home
              </Link>

              <Link href="/korporat">
                Korporat
              </Link>

              <Link href="/program">
                Program
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h4 className="mb-5 text-xl font-semibold">
              Hubungi Kami
            </h4>

            <p className="text-gray-400 leading-8">
              Yayasan Terengganu
              <br />
              Kuala Terengganu
              <br />
              Terengganu
            </p>

            <p className="mt-5 text-teal-400">
              {site.email}
            </p>

          </div>

        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-gray-500">

          {site.copyright}

        </div>

      </div>
    </footer>
  );
}