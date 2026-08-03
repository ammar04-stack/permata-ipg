"use client";

import { committee } from "@/data/committee";
import Image from "next/image";
import { motion } from "framer-motion";

export default function President() {
  return (
    <section className="bg-black py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Gambar */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Image
            src={committee.president.image}
            alt="Yang Dipertua PERMATA IPG"
            width={420}
            height={520}
            className="rounded-3xl object-cover shadow-2xl"
          />
        </motion.div>

        {/* Ucapan */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 uppercase tracking-[5px] text-teal-400">
            Ucapan Yang Dipertua
          </p>

          <h2 className="text-4xl font-bold">
            Permata IPG pencetus
            <span className="text-teal-400"> Revolusi Pendidikan</span>
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-300">
            PERMATA IPG bukan sekadar sebuah persatuan,
            tetapi sebuah keluarga yang menjadi wadah
            kebajikan, pembangunan sahsiah, kepimpinan
            dan kecemerlangan mahasiswa anak Terengganu.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-300">
            Saya mengajak seluruh warga PERMATA IPG
            untuk terus bersama-sama menyumbang idea,
            tenaga dan semangat demi memartabatkan
            persatuan ini ke tahap yang lebih tinggi.
          </p>

          <div className="mt-10">
            <h3 className="text-2xl font-bold">
              {committee.president.name}
            </h3>

            <p className="text-teal-400">
              {committee.president.position}
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}