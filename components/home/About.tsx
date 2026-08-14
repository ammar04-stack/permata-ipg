"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Users,
  HeartHandshake,
  GraduationCap,
  HandHelping,
} from "lucide-react";

import { stats } from "@/data/stats";

export default function About() {
  return (
    <section
      id="mengenai-kami"
      className="min-h-screen scroll-mt-20 bg-black px-6 py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1350px] px-6 lg:px-10 xl:px-14">

        {/* =========================================================
            PERMATA IPG DALAM ANGKA
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 pt-4"
        >
          {/* Tajuk */}
          <h2 className="h-20 py-3 text-center text-4xl font-bold text-white lg:text-5xl">
            PERMATA IPG{" "}
            <span className="text-teal-400">
              Dalam Angka
            </span>
          </h2>

          {/* Statistik */}
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {stats.map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-white/10 bg-[#06131A]/80 px-8 py-7 text-center backdrop-blur-lg"
              >
                <h3 className="text-5xl font-bold text-teal-400">
                  {item.value}
                  {item.suffix}
                </h3>

                <p className="mt-3 text-lg text-gray-300">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* =========================================================
            MENGENAI KAMI
        ========================================================= */}

        <div className="grid min-h-[520px] items-center gap-16 lg:grid-cols-[1.5fr_0.8fr]">

          {/* =========================
              KIRI
          ========================= */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.5em] text-teal-400">
              Mengenai Kami
            </p>

            <h2 className="mb-6 text-5xl font-bold text-white lg:text-6xl">
              PERMATA{" "}
              <span className="text-teal-400">
                IPG
              </span>
            </h2>

            <p className="max-w-3xl text-lg leading-9 text-gray-300">
              Persatuan Mahasiswa Anak Terengganu IPG merupakan sebuah
              organisasi yang menghimpunkan mahasiswa anak Terengganu di
              Institut Pendidikan Guru Kampus Dato&apos; Razali Ismail.
            </p>

            <p className="mt-4 max-w-3xl text-lg leading-9 text-gray-300">
              Persatuan ini berperanan sebagai medium kebajikan,
              pembangunan sahsiah, kepimpinan, akademik dan
              kesukarelawanan.
            </p>

            {/* Fokus PERMATA */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">

              {/* Kebajikan */}
              <div className="flex items-center gap-4">
                <Users className="h-8 w-8 text-teal-400" />

                <span className="text-lg text-white">
                  Kebajikan Mahasiswa
                </span>
              </div>

              {/* Akademik */}
              <div className="flex items-center gap-4">
                <GraduationCap className="h-8 w-8 text-teal-400" />

                <span className="text-lg text-white">
                  Akademik
                </span>
              </div>

              {/* Komuniti */}
              <div className="flex items-center gap-4">
                <HeartHandshake className="h-8 w-8 text-teal-400" />

                <span className="text-lg text-white">
                  Komuniti
                </span>
              </div>

              {/* Kepimpinan */}
              <div className="flex items-center gap-4">
                <HandHelping className="h-8 w-8 text-teal-400" />

                <span className="text-lg text-white">
                  Kepimpinan
                </span>
              </div>

            </div>
          </motion.div>

         {/* =========================
    KANAN
========================= */}

<motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  className="flex justify-center lg:justify"
>
  <div className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-9 py-10 backdrop-blur-lg">

    {/* Logo */}
    <div className="flex w-full justify-center">
      <Image
        src="/images/logo/permata-logo.png"
        alt="Logo PERMATA IPG"
        width={135}
        height={135}
        className="object-contain"
      />
    </div>

    {/* Slogan */}
    <h3 className="mt-7 text-center text-3xl font-bold leading-tight text-white">
      Satu Negeri,
      <br />
      Satu Keluarga
    </h3>

    {/* Maklumat */}
    <div className="mt-8 w-full border-t border-white/10 pt-7">

      {/* Ditubuhkan */}
      <div className="flex items-center justify-between gap-6">
        <span className="text-gray-400">
          Ditubuhkan
        </span>

        <span className="font-medium text-white">
          2017
        </span>
      </div>

      {/* Kampus */}
      <div className="mt-5 flex items-start justify-between gap-6">
        <span className="text-gray-400">
          Kampus
        </span>

        <span className="max-w-[180px] text-right font-medium text-white">
          Dato&apos; Razali Ismail
        </span>
      </div>

    </div>
  </div>
</motion.div>

        </div>
      </div>
    </section>
  );
}