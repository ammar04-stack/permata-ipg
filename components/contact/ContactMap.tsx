import Container from "@/components/common/Container";
import { contact } from "@/data/contact";

export default function ContactMap() {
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

          <iframe
            src={contact.maps}
            width="100%"
            height="500"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

        </div>

      </Container>

    </section>
  );
}