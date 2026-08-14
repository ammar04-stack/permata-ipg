export default function AboutCorporate() {
  return (
    <section
      id="about"
      className="bg-slate-950 px-6 py-16 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center">

        {/* Tajuk */}
        <h2 className="h-15 text-center text-4xl font-bold text-white lg:text-5xl">
          Pengenalan
        </h2>

        {/* Kotak Pengenalan */}
        <div className="
          mt-10
          w-full
          max-w-5xl
          rounded-3xl
          border
          border-white/10
          bg-white/5
          px-10
          py-9
          text-center
          backdrop-blur-xl
          lg:px-14
        ">

          <p className="text-lg leading-9 text-gray-300">
            Persatuan Mahasiswa Anak Terengganu IPG (PERMATA IPG)
            merupakan sebuah persatuan yang menghimpunkan mahasiswa
            kelahiran Negeri Terengganu yang sedang mengikuti pengajian
            di Institut Pendidikan Guru Kampus Dato&apos; Razali Ismail.

            <br />
            <br />

            Persatuan ini menjadi platform dalam membentuk kepimpinan,
            memperkukuh ukhuwah, menjaga kebajikan ahli serta
            melaksanakan pelbagai program pembangunan mahasiswa,
            kesukarelawanan dan khidmat komuniti.
          </p>

        </div>

      </div>
    </section>
  );
}