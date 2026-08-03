"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/stats";

export default function Stats() {
  return (
    <section className="bg-[#06131A] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-4xl font-bold"
        >
          PERMATA IPG
          <span className="text-teal-400"> Dalam Angka</span>
        </motion.h2>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {stats.map((item) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-lg"
            >

              <h3 className="text-5xl font-bold text-teal-400">
                {item.value}
                {item.suffix}
              </h3>

              <p className="mt-4 text-lg text-gray-300">
                {item.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}