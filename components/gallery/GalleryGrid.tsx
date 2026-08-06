"use client";

import { useState } from "react";
import Image from "next/image";
import GalleryLightbox from "./GalleryLightbox";

interface Props {
  title: string;
  images: string[];
}

export default function GalleryGrid({
  title,
  images,
}: Props) {

  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);

  const next = () =>
    setCurrent((prev) => (prev + 1) % images.length);

  const prev = () =>
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {images.map((image, index) => (

          <button
            key={index}
            onClick={() => {
              setCurrent(index);
              setOpen(true);
            }}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl"
          >

            <Image
              src={image}
              alt={`${title} ${index + 1}`}
              fill
              className="object-cover transition duration-500 group-hover:scale-110"
            />

          </button>

        ))}

      </div>

      <GalleryLightbox
        images={images}
        current={current}
        open={open}
        onClose={() => setOpen(false)}
        onNext={next}
        onPrev={prev}
      />
    </>
  );
}