import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
      rounded-3xl
      bg-slate-900
      shadow-xl
      overflow-hidden
      transition-all
      duration-300
      hover:shadow-teal-500/20
      ${className}
      `}
    >
      {children}
    </div>
  );
}