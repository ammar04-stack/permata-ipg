import Image from "next/image";
import Link from "next/link";

import Container from "@/components/common/Container";
import { getSettings } from "@/lib/services/settings.service";

import {
  MapPin,
  Mail,
  Phone,
  Globe,
  Camera,
  Music2,
} from "lucide-react";

export default async function Footer() {

  const settings = await getSettings();

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950">

      <Container>

        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">

          {/* =========================
              LOGO & MAKLUMAT
          ========================= */}

          <div>

            {settings?.logo_url ? (
              <Image
                src={settings.logo_url}
                alt={settings.site_name}
                width={70}
                height={70}
                className="object-contain"
              />
            ) : (
              <Image
                src="/images/logo/permata-logo.png"
                alt="PERMATA IPG"
                width={70}
                height={70}
              />
            )}

            <h3 className="mt-6 text-2xl font-bold text-white">
              {settings?.site_name ?? "PERMATA IPG"}
            </h3>

            <p className="mt-4 leading-8 text-gray-400">
              {settings?.description ??
                "Persatuan Mahasiswa Anak Terengganu IPG"}
            </p>

            {settings?.address && (
              <p className="mt-2 text-gray-500">
                {settings.address}
              </p>
            )}

          </div>

          {/* =========================
              MENU
          ========================= */}

          <div>

            <h4 className="mb-6 text-lg font-semibold text-white">
              Pautan
            </h4>

            <div className="space-y-4">

              <Link
                href="/"
                className="block text-gray-400 transition hover:text-teal-400"
              >
                Utama
              </Link>

              <Link
                href="/korporat"
                className="block text-gray-400 transition hover:text-teal-400"
              >
                Korporat
              </Link>

              <Link
                href="/program"
                className="block text-gray-400 transition hover:text-teal-400"
              >
                Program
              </Link>

              <Link
                href="/media"
                className="block text-gray-400 transition hover:text-teal-400"
              >
                Media
              </Link>

              <Link
                href="/hubungi-kami"
                className="block text-gray-400 transition hover:text-teal-400"
              >
                Hubungi Kami
              </Link>

            </div>

          </div>

          {/* =========================
              HUBUNGI
          ========================= */}

          <div>

            <h4 className="mb-6 text-lg font-semibold text-white">
              Hubungi
            </h4>

            <div className="space-y-4 text-gray-400">

              {settings?.address && (
                <div className="flex items-start gap-3">

                  <MapPin
                    size={18}
                    className="mt-1 shrink-0"
                  />

                  <span>
                    {settings.address}
                  </span>

                </div>
              )}

              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 transition hover:text-teal-400"
                >

                  <Mail size={18} />

                  <span>
                    {settings.email}
                  </span>

                </a>
              )}

              {settings?.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-3 transition hover:text-teal-400"
                >

                  <Phone size={18} />

                  <span>
                    {settings.phone}
                  </span>

                </a>
              )}

            </div>

          </div>

          {/* =========================
              MEDIA SOSIAL
          ========================= */}

          <div>

            <h4 className="mb-6 text-lg font-semibold text-white">
              Media Sosial
            </h4>

            <div className="space-y-4">

              {settings?.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 transition hover:text-teal-400"
                >
                  <Globe size={18} />

                  <span>
                    Facebook
                  </span>
                </a>
              )}

              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 transition hover:text-teal-400"
                >
                  <Camera size={18} />

                  <span>
                    Instagram
                  </span>
                </a>
              )}

              {settings?.tiktok_url && (
                <a
                  href={settings.tiktok_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 transition hover:text-teal-400"
                >
                  <Music2 size={18} />

                  <span>
                    TikTok
                  </span>
                </a>
              )}

            </div>

          </div>

        </div>

        {/* =========================
            COPYRIGHT
        ========================= */}

        <div className="border-t border-slate-800 py-8 text-center">

          <p className="text-sm text-gray-500">
            © {year}{" "}
            {settings?.site_name ?? "PERMATA IPG"}.
            {" "}
            Hak Cipta Terpelihara.
          </p>

        </div>

      </Container>

    </footer>
  );
}