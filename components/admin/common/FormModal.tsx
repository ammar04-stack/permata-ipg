"use client";

import { X } from "lucide-react";
import { ReactNode } from "react";

interface ProgramModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export default function ProgramModal({
  open,
  title,
  onClose,
  children,
}: ProgramModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <div
  className="
    w-full
    max-w-5xl
    max-h-[90vh]
    overflow-hidden
    rounded-3xl
    bg-white
    shadow-2xl
  "
>

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <h2 className="text-2xl font-bold text-slate-800">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-slate-100"
          >
            <X />
          </button>

        </div>

        {/* Content */}

        <div
  className="
    max-h-[calc(90vh-90px)]
    overflow-y-auto
    p-8
    scrollbar-thin
    scrollbar-thumb-slate-400
    scrollbar-track-transparent
  "
>
  {children}
</div>

      </div>

    </div>
  );
}