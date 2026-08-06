import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface QuickActionProps {
  title: string;
  href: string;
  icon: LucideIcon;
}

export default function QuickAction({
  title,
  href,
  icon: Icon,
}: QuickActionProps) {
  return (
    <Link
      href={href}
      className="rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500 hover:text-white hover:shadow-xl"
    >
      <Icon size={32} />

      <h3 className="mt-6 text-xl font-semibold">
        {title}
      </h3>

    </Link>
  );
}