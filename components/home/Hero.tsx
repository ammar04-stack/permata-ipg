"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { committee } from "@/data/committee";
import { ArrowDown } from "lucide-react";

const images = [
  "/images/hero/hero-1.JPG",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.jpg",
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden pt-20">

      {/* Background Slider */}
      <div className="absolute inset-0">

        {images.map((image, index) => (
          <Image
            key={image}
            src={image}
            alt={`Hero ${index + 1}`}
            fill
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ${
              currentImage === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between gap-12 px-6">

        <div className="max-w-3xl">

          <p className="mb-4 uppercase tracking-[6px] text-teal-300">
            Portal Rasmi
          </p>

          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            {site.name}
          </h1>

          <p className="mt-6 text-xl text-gray-200">
            {site.campus}
          </p>

          <p className="mt-2 text-lg text-gray-300">
            {site.location}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
               href="#about"
               className="rounded-xl bg-teal-500 px-8 py-4 font-semibold transition hover:bg-teal-600"
            >
             Kenali Kami
            </a>

           <a
               href="#programs"
                className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
            >
             Program Kami
            </a>

          </div>

        </div>

      </div>
      <div className="hidden lg:block">
  <div className="w-80 rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl shadow-2xl">

    <Image
      src={committee.president.image}
      alt={committee.president.name}
      width={320}
      height={400}
      className="rounded-2xl object-cover"
    />

    <h3 className="mt-5 text-2xl font-bold text-white">
      {committee.president.name}
    </h3>

    <p className="text-teal-300">
      {committee.president.position}
    </p>

    <p className="mt-4 text-sm leading-7 text-gray-300">
      &quot;{committee.president.quote}&quot;
    </p>

  </div>
</div>
<div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
  <ArrowDown className="h-8 w-8 text-white/80" />
</div>
    </section>
  );
}