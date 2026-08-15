import Link from "next/link";
import { Home, ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6">

      {/* Background decoration */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-2xl text-center">

        {/* Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-400/20 bg-teal-500/10">
          <SearchX
            size={38}
            className="text-teal-400"
          />
        </div>

        {/* 404 */}
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.4em] text-teal-400">
          Ralat 404
        </p>

        <h1 className="mt-4 text-7xl font-black tracking-tight text-white md:text-8xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold text-white md:text-3xl">
          Halaman Tidak Ditemui
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-400 md:text-lg">
          Maaf, halaman yang anda cari tidak wujud, telah dipindahkan
          atau pautannya tidak lagi tersedia.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Link
            href="/"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-teal-500
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:-translate-y-0.5
              hover:bg-teal-400
            "
          >
            <Home size={19} />
            Kembali ke Laman Utama
          </Link>

          <Link
            href="/program"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-700
              px-6
              py-3
              font-semibold
              text-slate-300
              transition
              hover:border-slate-500
              hover:bg-slate-900
              hover:text-white
            "
          >
            <ArrowLeft size={19} />
            Lihat Program
          </Link>

        </div>

        {/* Branding */}
        <div className="mt-16 border-t border-slate-800 pt-8">
          <p className="font-semibold text-white">
            PERMATA IPG
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Persatuan Mahasiswa Anak Terengganu Institut Pendidikan Guru
          </p>
        </div>

      </div>

    </main>
  );
}