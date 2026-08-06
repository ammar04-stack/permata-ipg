"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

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

export default function Navbar() {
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
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">

          <Image
            src="/images/logo/permata-logo.png"
            alt="PERMATA IPG"
            width={55}
            height={55}
          />

          <div>

            <h2 className="text-lg font-bold text-white">
              PERMATA IPG
            </h2>

            <p className="text-xs text-gray-300">
              Portal Rasmi
            </p>

          </div>

        </Link>

        {/* Desktop */}

        <nav className="hidden items-center gap-8 lg:flex">

          {menu.map((item) => (

            <Link
              key={item.name}
              href={item.href}
              className="font-medium text-white transition hover:text-teal-400"
            >
              {item.name}
            </Link>

          ))}

          <Link
            href="/login"
            className="rounded-xl bg-teal-500 px-6 py-3 font-semibold text-white transition hover:bg-teal-600"
          >
            Login Admin
          </Link>

        </nav>

        {/* Mobile */}

        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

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
              className="mt-4 rounded-xl bg-teal-500 px-5 py-3 text-center font-semibold text-white"
            >
              Login Admin
            </Link>

          </nav>

        </div>

      )}

    </header>
  );
}