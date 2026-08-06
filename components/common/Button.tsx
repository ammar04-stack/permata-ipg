import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
}

export default function Button({
  href,
  children,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className="
      inline-flex
      items-center
      rounded-xl
      bg-teal-500
      px-6
      py-3
      font-semibold
      text-white
      transition-all
      duration-300
      hover:bg-teal-600
      hover:scale-105
      "
    >
      {children}
    </Link>
  );
}