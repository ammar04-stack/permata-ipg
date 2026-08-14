"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Home,
  CalendarDays,
  Images,
  Users,
  Settings,
} from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Laman Utama",
    href: "/admin/homepage",
    icon: Home,
  },
  {
    title: "Program",
    href: "/admin/program",
    icon: CalendarDays,
  },
  {
    title: "Media",
    href: "/admin/media",
    icon: Images,
  },
  {
    title: "Ahli Jawatankuasa",
    href: "/admin/committee",
    icon: Users,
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
    <aside
  className="
    sticky
    top-0
    z-40
    flex
    h-screen
    w-72
    shrink-0
    flex-col
    border-r
    border-slate-800
    bg-slate-950
  "
>
      {/* Logo */}

      <div className="border-b border-slate-800 px-8 py-7">

        <h1 className="text-2xl font-bold text-white">
          PERMATA CMS
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Content Management System
        </p>

      </div>

      {/* Menu */}

      <nav className="flex-1 overflow-y-auto px-4 py-6">

        {menus.map((menu) => {
          const Icon = menu.icon;

          const active =
            pathname === menu.href ||
            (
              menu.href !== "/admin" &&
              pathname.startsWith(`${menu.href}/`)
            );

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className={`
                mb-2
                flex
                items-center
                gap-3
                rounded-xl
                px-4
                py-3
                font-medium
                transition-all
                duration-200
                ${
                  active
                    ? "bg-teal-500 text-white shadow-lg shadow-teal-500/10"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <Icon
                size={21}
                className="shrink-0"
              />

              <span>
                {menu.title}
              </span>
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