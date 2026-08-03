"use client";

import Image from "next/image";

interface FlipCardProps {
  name: string;
  position: string;
  frontImage: string;
  backImage: string;
  quote: string;
}

export default function FlipCard({
  name,
  position,
  frontImage,
  backImage,
  quote,
}: FlipCardProps) {
  return (
    <div
      className="group h-[420px] w-[300px] [perspective:1000px]"
    >
      <div
        className="relative h-full w-full rounded-3xl transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
      >
        {/* FRONT */}

        <div
          className="absolute inset-0 overflow-hidden rounded-3xl bg-white shadow-2xl [backface-visibility:hidden]"
        >
          <Image
            src={frontImage}
            alt={name}
            fill
            className="object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">

            <h2 className="text-2xl font-bold text-white">
              {name}
            </h2>

            <p className="text-teal-300">
              {position}
            </p>

          </div>
        </div>

        {/* BACK */}

        <div
          className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center rounded-3xl bg-slate-900 p-8 text-center text-white [backface-visibility:hidden]"
        >
          <Image
            src={backImage}
            alt={name}
            width={130}
            height={130}
            className="rounded-full border-4 border-teal-400 object-cover"
          />

          <h2 className="mt-6 text-2xl font-bold">
            {name}
          </h2>

          <p className="text-teal-300">
            {position}
          </p>

          <p className="mt-6 italic leading-8 text-gray-300">
            &quot;{quote}&quot;
          </p>

        </div>

      </div>
    </div>
  );
}