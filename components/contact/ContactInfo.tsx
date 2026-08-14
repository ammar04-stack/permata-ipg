import {
  MapPin,
  Mail,
  Phone,
  Globe,
  Camera,
  Music2,
} from "lucide-react";

import Link from "next/link";
import Container from "@/components/common/Container";

import { SiteSettings } from "@/lib/types/settings";

interface Props {
  settings: SiteSettings | null;
}

export default function ContactInfo({
  settings,
}: Props) {
  return (
    <section className="bg-slate-950 py-24">

      <Container>

        <div className="grid gap-8 md:grid-cols-2">

          {/* =========================
              ALAMAT
          ========================= */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <MapPin
              className="mb-5 text-teal-400"
              size={30}
            />

            <h3 className="text-2xl font-bold text-white">
              Alamat
            </h3>

            <p className="mt-5 leading-8 text-gray-300">
              {settings?.address ||
                "Alamat belum ditetapkan."}
            </p>

          </div>

          {/* =========================
              TELEFON
          ========================= */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <Phone
              className="mb-5 text-teal-400"
              size={30}
            />

            <h3 className="text-2xl font-bold text-white">
              Telefon
            </h3>

            {settings?.phone ? (
              <a
                href={`tel:${settings.phone}`}
                className="mt-5 block text-gray-300 hover:text-teal-400"
              >
                {settings.phone}
              </a>
            ) : (
              <p className="mt-5 text-gray-500">
                Belum ditetapkan.
              </p>
            )}

          </div>

          {/* =========================
              EMEL
          ========================= */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <Mail
              className="mb-5 text-teal-400"
              size={30}
            />

            <h3 className="text-2xl font-bold text-white">
              Emel
            </h3>

            {settings?.email ? (
              <a
                href={`mailto:${settings.email}`}
                className="mt-5 block break-all text-gray-300 hover:text-teal-400"
              >
                {settings.email}
              </a>
            ) : (
              <p className="mt-5 text-gray-500">
                Belum ditetapkan.
              </p>
            )}

          </div>

          {/* =========================
              MEDIA SOSIAL
          ========================= */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <h3 className="mb-6 text-2xl font-bold text-white">
              Media Sosial
            </h3>

            <div className="space-y-5">

              {settings?.facebook_url && (
                <Link
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-teal-400"
                >
                  <Globe size={22} />
                  Facebook
                </Link>
              )}

              {settings?.instagram_url && (
                <Link
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-teal-400"
                >
                  <Camera size={22} />
                  Instagram
                </Link>
              )}

              {settings?.tiktok_url && (
                <Link
                  href={settings.tiktok_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-teal-400"
                >
                  <Music2 size={22} />
                  TikTok
                </Link>
              )}

              {!settings?.facebook_url &&
                !settings?.instagram_url &&
                !settings?.tiktok_url && (
                  <p className="text-gray-500">
                    Media sosial belum ditetapkan.
                  </p>
                )}

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}