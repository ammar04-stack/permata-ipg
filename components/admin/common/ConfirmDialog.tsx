"use client";

import { TriangleAlert } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">

        <div className="flex justify-center">

          <div className="rounded-full bg-red-100 p-4">
            <TriangleAlert
              size={40}
              className="text-red-500"
            />
          </div>

        </div>

        <h2 className="mt-6 text-center text-2xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="mt-4 text-center leading-7 text-slate-500">
          {message}
        </p>

        <div className="mt-8 flex justify-end gap-4">

          <button
            onClick={onCancel}
            className="rounded-xl bg-slate-200 px-5 py-3 transition hover:bg-slate-300"
          >
            Batal
          </button>

          <button
            onClick={onConfirm}
            className="rounded-xl bg-red-500 px-5 py-3 text-white transition hover:bg-red-600"
          >
            Ya, Padam
          </button>

        </div>

      </div>

    </div>
  );
}