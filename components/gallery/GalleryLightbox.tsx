"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryLightboxProps {
  images: string[];
  current: number;
  open: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function GalleryLightbox({
  images,
  current,
  open,
  onClose,
  onNext,
  onPrev,
}: GalleryLightboxProps) {

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {

      if (e.key === "Escape") {
        onClose();
      }

      if (e.key === "ArrowRight") {
        onNext();
      }

      if (e.key === "ArrowLeft") {
        onPrev();
      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);

  }, [open, onClose, onNext, onPrev]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-sm"
    >

      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute right-8 top-8 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <X size={28} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-8 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <ChevronLeft size={34} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-8 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
      >
        <ChevronRight size={34} />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-[85vh] w-[90vw] max-w-7xl"
      >
        <Image
          src={images[current]}
          alt="Gallery"
          fill
          className="object-contain"
          priority
        />
      </div>

    </div>
  );
}