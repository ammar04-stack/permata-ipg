import Container from "@/components/common/Container";

import { SiteSettings } from "@/lib/types/settings";

interface Props {
  settings: SiteSettings | null;
}

export default function ContactMap({
  settings,
}: Props) {
  return (
    <section className="bg-slate-950 pb-24">

      <Container>

        <div className="mb-10 text-center">

          <p className="uppercase tracking-[0.3em] text-teal-400">
            Lokasi
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white">
            Lokasi PERMATA IPG
          </h2>

        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-800 shadow-xl">

          {settings?.maps_url ? (
            <iframe
              src={settings.maps_url}
              width="100%"
              height="500"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />
          ) : (
            <div className="flex h-[500px] items-center justify-center bg-slate-900">

              <p className="text-gray-500">
                Peta lokasi belum ditetapkan.
              </p>

            </div>
          )}

        </div>

      </Container>

    </section>
  );
}