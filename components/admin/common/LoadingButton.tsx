"use client";

interface Props {
  loading: boolean;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}

export default function LoadingButton({
  loading,
  children,
  type = "submit",
  onClick,
  className = "",
}: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`rounded-xl bg-teal-500 px-6 py-3 font-medium text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:bg-slate-400 ${className}`}
    >
      {loading ? "Sedang Menyimpan..." : children}
    </button>
  );
}