"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface ExcoCardProps {
  name: string;
  position: string;
  portfolio: string;
  tasks: string[];
  images: string[];
}

export default function ExcoCard({
  name,
  position,
  portfolio,
  tasks,
  images,
}: ExcoCardProps) {
  const [current, setCurrent] = useState(0);
  const nextImage = () => {
  setCurrent((prev) => (prev + 1) % images.length);
};

const prevImage = () => {
  setCurrent((prev) =>
    prev === 0 ? images.length - 1 : prev - 1
  );
};

  return (
    <div
      className="overflow-hidden rounded-3xl bg-slate-900 shadow-xl transition-all duration-500 hover:shadow-teal-500/20"
    >
      <div className="grid md:grid-cols-2">

{/* ================= GAMBAR ================= */}

<div className="flex flex-col items-center justify-center bg-slate-950 p-8">

  <div className="relative h-[430px] w-[300px] overflow-hidden rounded-3xl shadow-2xl">

    <Image
      src={images[current]}
      alt={name}
      fill
      sizes="300px"
      className={`object-cover transition-all duration-500 $`}
    />
    <button
  onClick={prevImage}
  className="
    absolute
    left-4
    top-1/2
    -translate-y-1/2
    rounded-full
    bg-black/40
    p-2
    text-white
    transition
    hover:bg-teal-500
  "
>
  <ChevronLeft size={22} />
</button>

<button
  onClick={nextImage}
  className="
    absolute
    right-4
    top-1/2
    -translate-y-1/2
    rounded-full
    bg-black/40
    p-2
    text-white
    transition
    hover:bg-teal-500
  "
>
  <ChevronRight size={22} />
</button>

  </div>

  {/* Indicator */}

  <div className="mt-6 flex gap-2">

    {images.map((_, index) => (

      <button
  key={index}
  onClick={() => setCurrent(index)}
  className={`h-2 rounded-full transition-all duration-300 ${
    current === index
      ? "w-8 bg-teal-400"
      : "w-2 bg-slate-500 hover:bg-slate-300"
  }`}
/>

    ))}

  </div>

</div>

        {/* ================= MAKLUMAT ================= */}

        <div className="flex flex-col justify-center p-10">

          <p className="text-sm uppercase tracking-[0.25em] text-teal-400">
            {portfolio}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            {name}
          </h2>

          <p className="mt-2 text-lg text-gray-300">
            {position}
          </p>

          <div className="my-6 h-px bg-slate-700" />

          <h3 className="mb-5 text-xl font-semibold text-white">
            Portfolio Tugas
          </h3>

          <div className="space-y-4">

            {tasks.map((task, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  size={20}
                  className="mt-1 text-teal-400"
                />

                <p className="leading-7 text-gray-300">
                  {task}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}
