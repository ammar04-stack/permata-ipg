"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { HeroSlide } from "@/lib/types/hero";
import { site } from "@/data/site";
import { ArrowDown } from "lucide-react";

interface HeroProps {
  slides: HeroSlide[];
}

export default function Hero({
  slides,
}: HeroProps) {
  const [currentImage, setCurrentImage] = useState(0);

  // =====================================================
  // AUTO SLIDER
  // =====================================================

  useEffect(() => {
    if (slides.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImage(
        (prev) => (prev + 1) % slides.length
      );
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [slides.length]);

  // =====================================================
  // HERO
  // =====================================================

  return (
    <section className="relative min-h-[720px] overflow-hidden bg-slate-950">

      {/* ================================================= */}
      {/* BACKGROUND SLIDER */}
      {/* ================================================= */}

      <div className="absolute inset-0">

        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentImage === index
                ? "opacity-100"
                : "opacity-0"
            }`}
          >

            {slide.image_url ? (
              <Image
                src={slide.image_url}
                alt={`Hero ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-slate-950" />
            )}

          </div>
        ))}

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/60" />

      </div>


      {/* ================================================= */}
      {/* CONTENT */}
      {/* ================================================= */}

      <div className="absolute left-6 top-1/2 -translate-y-1/2 md:left-8 lg:left-12 xl:left-16">
        <div className="max-w-4xl">

          {/* ================================================= */}
          {/* BADGE */}
          {/* ================================================= */}

          <p className="mb-5 uppercase tracking-[6px] text-teal-300">
            Portal Rasmi
          </p>


          {/* ================================================= */}
          {/* TAJUK */}
          {/* ================================================= */}

          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
            PERMATA IPG
          </h1>


          {/* ================================================= */}
          {/* SUBTAJUK */}
          {/* ================================================= */}

          <p className="mt-6 text-2xl font-medium text-gray-200 md:text-3xl">
            PERSATUAN MAHASISWA ANAK TERENGGANU
          </p>


          {/* ================================================= */}
          {/* KAMPUS */}
          {/* ================================================= */}

          <p className="mt-5 text-lg text-gray-300">
            {site.campus}
          </p>

          <p className="mt-2 text-lg text-gray-300">
            {site.location}
          </p>


          {/* ================================================= */}
          {/* BUTTON */}
          {/* ================================================= */}

          <div className="mt-6 flex flex-wrap gap-4">

<div className="mt-6 flex items-center gap-4">

  <a
    href="#mengenai-kami"
    className="flex h-8 min-w-[90px] items-center justify-center rounded-full bg-teal-500 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-400"
  >
    Kenali Kami
  </a>

  <Link
    href="/program"
    className="flex h-8 min-w-[105px] items-center justify-center rounded-full border border-white/80 px-6 text-sm font-semibold text-white transition-all duration-300 hover:border-teal-400 hover:text-teal-400"
  >
    Program Kami
  </Link>

</div>

</div>
        </div>

      </div>


      {/* ================================================= */}
      {/* SCROLL DOWN */}
      {/* ================================================= */}

      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">

        <a
          href="#about"
          className="flex flex-col items-center text-gray-300 transition hover:text-white"
        >

          <span className="mb-2 text-xs uppercase tracking-[4px]">
            Terokai
          </span>

          <ArrowDown
            size={22}
            className="animate-bounce"
          />

        </a>

      </div>


      {/* ================================================= */}
      {/* SLIDE INDICATOR */}
      {/* ================================================= */}

      {slides.length > 1 && (
        <div className="absolute bottom-8 right-8 z-20 hidden gap-2 md:flex">

          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentImage(index)}
              aria-label={`Pergi ke slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentImage === index
                  ? "w-10 bg-teal-400"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}

        </div>
      )}

    </section>
  );
}