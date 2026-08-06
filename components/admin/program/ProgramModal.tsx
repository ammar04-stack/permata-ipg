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

      <div className="relative w-full max-w-3xl rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-300">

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

        <div className="p-8">
          {children}
        </div>

      </div>

    </div>
  );
}