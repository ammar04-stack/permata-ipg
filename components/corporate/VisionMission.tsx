export default function VisionMission() {
  return (
    <section className="bg-[#06131A] px-6 py-16 lg:px-10">

      {/* Container utama - paksa ke tengah */}
      <div className="flex w-full justify-center">

        {/* Grid Visi & Misi */}
        <div className="grid w-full max-w-5xl gap-8 md:grid-cols-2">

          {/* ================= VISI ================= */}

          <div className="rounded-3xl bg-teal-500 p-10">

            <h2 className="mb-6 text-3xl font-bold text-white">
              Visi
            </h2>

            <p className="text-lg leading-8 text-white">
              Menjadi persatuan mahasiswa yang progresif,
              berintegriti serta menjadi wadah pembangunan
              mahasiswa anak Terengganu.
            </p>

          </div>


          {/* ================= MISI ================= */}

          <div className="rounded-3xl bg-white p-10">

            <h2 className="mb-6 text-3xl font-bold text-slate-900">
              Misi
            </h2>

            <ul className="space-y-4 text-lg leading-8 text-gray-700">

              <li>
                • Memperkasa kebajikan ahli.
              </li>

              <li>
                • Melahirkan pemimpin mahasiswa berkualiti.
              </li>

              <li>
                • Mengukuhkan hubungan bersama komuniti.
              </li>

              <li>
                • Menjadi penghubung antara mahasiswa dan alumni.
              </li>

            </ul>

          </div>

        </div>

      </div>

    </section>
  );
}