import Container from "@/components/common/Container";

export default function ContactHero() {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-32">

      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <p className="uppercase tracking-[0.35em] text-teal-400">
            Hubungi Kami
          </p>

          <h1 className="mt-6 text-5xl font-bold text-white">
            Kami Sedia Membantu Anda
          </h1>

          <p className="mt-8 text-lg leading-8 text-gray-300">
            Sebarang pertanyaan, cadangan ataupun kerjasama boleh
            disalurkan melalui maklumat perhubungan yang disediakan.
          </p>

        </div>

      </Container>

    </section>
  );
}