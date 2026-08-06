import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/Container";
import { corporate } from "@/data/corporate";
import {
  MapPin,
  Mail,
  Phone,
  Globe,
  Camera,
  Music2,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950">

      <Container>

        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <Image
              src="/images/logo/permata-logo.png"
              alt="PERMATA IPG"
              width={70}
              height={70}
            />

            <h3 className="mt-6 text-2xl font-bold text-white">
              {corporate.shortName}
            </h3>

            <p className="mt-4 leading-8 text-gray-400">
              {corporate.name}
            </p>

            <p className="mt-2 text-gray-500">
              {corporate.campus}
            </p>

          </div>

          {/* Menu */}

          <div>

            <h4 className="mb-6 text-lg font-semibold text-white">
              Pautan
            </h4>

            <div className="space-y-4">

              <Link href="/" className="block text-gray-400 hover:text-teal-400">
                Utama
              </Link>

              <Link href="/korporat" className="block text-gray-400 hover:text-teal-400">
                Korporat
              </Link>

              <Link href="/program" className="block text-gray-400 hover:text-teal-400">
                Program
              </Link>

              <Link href="/media" className="block text-gray-400 hover:text-teal-400">
                Media
              </Link>

              <Link href="/hubungi-kami" className="block text-gray-400 hover:text-teal-400">
                Hubungi Kami
              </Link>

            </div>

          </div>

          {/* Hubungi */}

          <div>

            <h4 className="mb-6 text-lg font-semibold text-white">
              Hubungi
            </h4>

            <div className="space-y-4 text-gray-400">

              <div className="space-y-4">

  <div className="flex items-center gap-3 text-gray-400">
    <MapPin size={18} />
    <span>Kuala Nerus, Terengganu</span>
  </div>

  <div className="flex items-center gap-3 text-gray-400">
    <Mail size={18} />
    <span>permataipg@gmail.com</span>
  </div>

  <div className="flex items-center gap-3 text-gray-400">
    <Phone size={18} />
    <span>+60 10-330 8977</span>
  </div>

</div>

            </div>

          </div>

          {/* Sosial */}

          <div>

            <h4 className="mb-6 text-lg font-semibold text-white">
              Media Sosial
            </h4>

            <div className="space-y-4">

  <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-teal-400">
    <Globe size={18} />
    <span>Facebook</span>
  </a>

  <a href="https://www.instagram.com/permata.ipg_?igsh=OTZld2R4Y3FiNmNw" className="flex items-center gap-3 text-gray-400 hover:text-teal-400">
    <Camera size={18} />
    <span>Instagram</span>
  </a>

  <a href="https://www.tiktok.com/@permata.ipg?_r=1&_t=ZS-98b6IECS3xQ" className="flex items-center gap-3 text-gray-400 hover:text-teal-400">
    <Music2 size={18} />
    <span>TikTok</span>
  </a>

</div>

          </div>

        </div>

        <div className="border-t border-slate-800 py-8 text-center">

          <p className="text-sm text-gray-500">
            © {year} {corporate.shortName}. Hak Cipta Terpelihara.
          </p>

        </div>

      </Container>

    </footer>
  );
}