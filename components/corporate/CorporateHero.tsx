"use client";

import Link from "next/link";

export default function CorporateHero() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-teal-950">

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
            className="flex h-8 min-w-[90px] items-center justify-center rounded-full bg-teal-500 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-400"
          >
            Kenali Kami
          </Link>

          <Link
            href="/"
            className="flex h-8 min-w-[105px] items-center justify-center rounded-full border border-white/80 px-6 text-sm font-semibold text-white transition-all duration-300 hover:border-teal-400 hover:text-teal-400"
          >
            Kembali
          </Link>

        </div>

      </div>

    </section>
  );
}