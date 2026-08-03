"use client";

import Link from "next/link";

export default function CorporateHero() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950">

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-teal-400">
          Korporat
        </p>

        <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
          Persatuan Mahasiswa
          <br />
          <span className="text-teal-400">
            Anak Terengganu IPG
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300">
          Sebuah organisasi mahasiswa yang berperanan memperkukuh kebajikan,
          kepimpinan, pembangunan sahsiah serta semangat kekeluargaan dalam
          kalangan mahasiswa anak Terengganu di IPGKDRI.
        </p>

        <div className="mt-10 flex justify-center gap-4">

          <Link
            href="#about"
            className="rounded-xl bg-teal-500 px-8 py-4 font-semibold text-white transition hover:bg-teal-600"
          >
            Kenali Kami
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
          >
            Kembali
          </Link>

        </div>

      </div>

    </section>
  );
}