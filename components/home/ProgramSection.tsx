"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { programs } from "@/data/programs";

export default function ProgramSection() {
  return (
    <section
  id="programs"
  className="bg-[#06131A] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold">
          Program
          <span className="text-teal-400"> Terkini</span>
        </h2>

        <p className="mt-4 text-center text-gray-400">
          Antara program yang telah dilaksanakan oleh PERMATA IPG.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {programs.map((program) => (
            <motion.div
              key={program.title}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-3xl bg-black shadow-xl"
            >

              <div className="relative h-60">

                <Image
                  src={program.cover}
                  alt={program.title}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-8">

                <p className="text-sm text-teal-400">
                  {program.date}
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  {program.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {program.description}
                </p>

                <button className="mt-6 font-semibold text-teal-400 hover:text-teal-300">
                  Lihat Program →
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}