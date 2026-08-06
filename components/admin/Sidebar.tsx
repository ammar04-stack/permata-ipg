"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Images,
  Users,
  Shield,
  Settings,
} from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Program",
    href: "/admin/program",
    icon: CalendarDays,
  },
  {
    title: "Galeri",
    href: "/admin/gallery",
    icon: Images,
  },
  {
    title: "AMT",
    href: "/admin/amt",
    icon: Users,
  },
  {
    title: "Exco",
    href: "/admin/exco",
    icon: Shield,
  },
  {
    title: "Tetapan",
    href: "/admin/setting",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-slate-950">

      {/* Logo */}

      <div className="border-b border-slate-800 p-8">

        <h1 className="text-2xl font-bold text-white">
          PERMATA CMS
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Content Management System
        </p>

      </div>

      {/* Menu */}

      <nav className="mt-6 flex-1 px-4">

        {menus.map((menu) => {
          const Icon = menu.icon;

          const active =
            pathname === menu.href;

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                active
                  ? "bg-teal-500 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />

              {menu.title}
            </Link>
          );
        })}

      </nav>

      {/* Footer Sidebar */}

      <div className="border-t border-slate-800 p-6">

        <p className="text-xs text-slate-500">
          PERMATA CMS v1.0
        </p>

      </div>

    </aside>
  );
}