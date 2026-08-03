"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, HeartHandshake, GraduationCap, HandHelping } from "lucide-react";

export default function About() {
  return (
    <section
  id="about"
  className="bg-black py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <p className="uppercase tracking-[6px] text-teal-400">
            Mengenai Kami
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            PERMATA
            <span className="text-teal-400"> IPG</span>
          </h2>

          <p className="mt-8 leading-9 text-gray-300">
            Persatuan Mahasiswa Anak Terengganu IPG merupakan sebuah
            organisasi yang menghimpunkan mahasiswa anak Terengganu
            di Institut Pendidikan Guru Kampus Dato&apos; Razali Ismail.
            Persatuan ini berperanan sebagai medium kebajikan,
            pembangunan sahsiah, kepimpinan, akademik dan
            kesukarelawanan.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">

            <div className="flex items-center gap-4">
              <Users className="text-teal-400" />
              <span>Kebajikan Mahasiswa</span>
            </div>

            <div className="flex items-center gap-4">
              <GraduationCap className="text-teal-400" />
              <span>Akademik</span>
            </div>

            <div className="flex items-center gap-4">
              <HeartHandshake className="text-teal-400" />
              <span>Komuniti</span>
            </div>

            <div className="flex items-center gap-4">
              <HandHelping className="text-teal-400" />
              <span>Kepimpinan</span>
            </div>

          </div>

        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >

          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-lg">

            <Image
              src="/images/logo/permata-logo.png"
              alt="Logo"
              width={140}
              height={140}
              className="mx-auto"
            />

            <h3 className="mt-8 text-center text-2xl font-bold">
              Satu Negeri,
              <br />
              Satu Keluarga
            </h3>

            <div className="mt-8 border-t border-white/10 pt-8">

              <div className="flex justify-between">
                <span className="text-gray-400">
                  Ditubuhkan
                </span>

                <span>2017</span>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="text-gray-400">
                  Kampus
                </span>

                <span>Dato&apos; Razali Ismail</span>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}