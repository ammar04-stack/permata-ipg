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
import { contact } from "@/data/contact";

export default function ContactInfo() {
  return (
    <section className="bg-slate-950 py-24">
      <Container>

        <div className="grid gap-8 md:grid-cols-2">

          {/* Alamat */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <MapPin className="mb-5 text-teal-400" size={30} />

            <h3 className="text-2xl font-bold text-white">
              Alamat
            </h3>

            <p className="mt-5 leading-8 text-gray-300">
              {contact.address}
            </p>

          </div>

          {/* Telefon */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <Phone className="mb-5 text-teal-400" size={30} />

            <h3 className="text-2xl font-bold text-white">
              Telefon
            </h3>

            <a
              href={`tel:${contact.phone}`}
              className="mt-5 block text-gray-300 hover:text-teal-400"
            >
              {contact.phone}
            </a>

          </div>

          {/* Emel */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <Mail className="mb-5 text-teal-400" size={30} />

            <h3 className="text-2xl font-bold text-white">
              Emel
            </h3>

            <a
              href={`mailto:${contact.email}`}
              className="mt-5 block text-gray-300 hover:text-teal-400 break-all"
            >
              {contact.email}
            </a>

          </div>

          {/* Media Sosial */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-teal-500">

            <h3 className="mb-6 text-2xl font-bold text-white">
              Media Sosial
            </h3>

            <div className="space-y-5">

              <Link
                href={contact.facebook}
                target="_blank"
                className="flex items-center gap-3 text-gray-300 hover:text-teal-400"
              >
                <Globe size={22} />
                Facebook
              </Link>

              <Link
                href={contact.instagram}
                target="_blank"
                className="flex items-center gap-3 text-gray-300 hover:text-teal-400"
              >
                <Camera size={22} />
                Instagram
              </Link>

              <Link
                href={contact.tiktok}
                target="_blank"
                className="flex items-center gap-3 text-gray-300 hover:text-teal-400"
              >
                <Music2 size={22} />
                TikTok
              </Link>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}