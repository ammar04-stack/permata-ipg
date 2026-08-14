"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SiteSettings } from "@/lib/types/settings";

const menu = [
  {
    name: "Utama",
    href: "/",
  },
  {
    name: "Korporat",
    href: "/korporat",
  },
  {
    name: "Program",
    href: "/program",
  },
  {
    name: "Media",
    href: "/media",
  },
  {
    name: "Hubungi",
    href: "/hubungi-kami",
  },
];

interface Props {
  settings: SiteSettings | null;
}

export default function Navbar({ settings }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl shadow-xl"
          : "bg-transparent"
      }`}
    >
      {/* =========================
          NAVBAR CONTAINER
      ========================= */}

      <div className="flex h-20 w-full items-center justify-between">

        {/* =========================
            LOGO
        ========================= */}

        <Link
          href="/"
          className="ml-8 flex shrink-0 items-center gap-3 lg:ml-10 xl:ml-12"
        >
          <Image
            src={
              settings?.logo_url ||
              "/images/logo/permata-logo.png"
            }
            alt={settings?.site_name || "PERMATA IPG"}
            width={55}
            height={55}
            className="object-contain"
          />

          <div>
            <h2 className="text-lg font-bold text-white">
              {settings?.site_name || "PERMATA IPG"}
            </h2>

            <p className="text-xs text-gray-300">
              Portal Rasmi
            </p>
          </div>
        </Link>

        {/* =========================
            DESKTOP NAVIGATION
        ========================= */}

        <nav className="mr-8 hidden items-center gap-10 lg:mr-10 lg:flex xl:mr-12">

          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-base font-semibold text-white transition duration-300 hover:text-teal-400"
            >
              {item.name}
            </Link>
          ))}

          {/* LOGIN ADMIN */}

          <Link
  href="/login"
  className="ml-2 flex h-8 min-w-[110px] items-center justify-center rounded-full bg-teal-500 px-8 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-teal-400 hover:shadow-xl hover:shadow-teal-500/20"
>
  Login Admin
</Link>

        </nav>

        {/* =========================
            MOBILE BUTTON
        ========================= */}

        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
          aria-label="Buka menu"
        >
          {open ? (
            <X size={30} />
          ) : (
            <Menu size={30} />
          )}
        </button>
      </div>

      {/* =========================
          MOBILE MENU
      ========================= */}

      {open && (
        <div className="border-t border-white/10 bg-slate-950 lg:hidden">

          <nav className="flex flex-col p-6">

            {menu.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="py-4 text-white"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/login"
              className="mt-4 rounded-full bg-teal-500 px-7 py-4 text-center font-bold text-white transition hover:bg-teal-400"
              onClick={() => setOpen(false)}
            >
              Login Admin
            </Link>

          </nav>
        </div>
      )}
    </header>
  );
}