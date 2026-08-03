"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menu = [
    { name: "Home", href: "/" },
    { name: "Korporat", href: "/korporat" },
    { name: "Program", href: "/program" },
  ];

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">

          <Image
            src="/images/logo/permata-logo.png"
            alt="PERMATA"
            width={50}
            height={50}
          />

          <div className="hidden md:block">
            <h2 className="font-bold text-lg">
              PERMATA IPG
            </h2>

            <p className="text-xs text-gray-300">
              Portal Rasmi
            </p>
          </div>

        </Link>

        {/* Desktop Menu */}
        <nav className="hidden gap-10 lg:flex">

          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition hover:text-teal-400"
            >
              {item.name}
            </Link>
          ))}

        </nav>

        {/* Login */}
        <Link
          href="/login"
          className="hidden rounded-xl bg-teal-500 px-5 py-3 font-semibold transition hover:bg-teal-600 lg:block"
        >
          Login Admin
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="border-t border-white/10 bg-black/95 lg:hidden">

          <nav className="flex flex-col p-6">

            {menu.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="py-4"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/login"
              className="mt-6 rounded-xl bg-teal-500 py-3 text-center font-semibold"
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