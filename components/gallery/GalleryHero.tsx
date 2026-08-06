import Container from "@/components/common/Container";

export default function GalleryHero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-32">

      <Container>

        <p className="uppercase tracking-[0.3em] text-teal-400">
          Media
        </p>

        <h1 className="mt-5 text-5xl font-bold text-white md:text-6xl">
          Galeri Program
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-300">
          Rakaman kenangan dan momen sepanjang program serta aktiviti
          yang telah dianjurkan oleh PERMATA IPG.
        </p>

      </Container>

    </section>
  );
}