"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { HomepageSettings } from "@/lib/types/homepage";

interface PresidentContentProps {
  president: HomepageSettings;
}

export default function PresidentContent({
  president,
}: PresidentContentProps) {
  return (
    <section className="flex min-h-screen items-center bg-[#06131A] px-6 py-24 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Gambar */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          {president.president_image ? (
            <Image
              src={president.president_image}
              alt={president.president_name}
              width={420}
              height={520}
              className="rounded-3xl object-cover shadow-2xl"
            />
          ) : (
            <div className="flex h-[520px] w-[420px] items-center justify-center rounded-3xl bg-slate-800 text-gray-400">
              Gambar YDP belum dimasukkan
            </div>
          )}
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

          <h2 className="text-4xl font-bold text-white">
            Permata IPG pencetus
            <span className="text-teal-400">
              {" "}Revolusi Pendidikan
            </span>
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-300">
            {president.president_quote}
          </p>

          <div className="mt-10">
            <h3 className="text-2xl font-bold text-white">
              {president.president_name}
            </h3>

            <p className="text-teal-400">
              {president.president_position}
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}