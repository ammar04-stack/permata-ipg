"use client";

import {
  Bell,
  CircleUserRound,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  createClient,
} from "@/lib/auth/client";

import LogoutButton from "./common/LogoutButton";

export default function Topbar() {
  const [email, setEmail] =
    useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      const supabase =
        createClient();

      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      if (
        !cancelled &&
        user
      ) {
        setEmail(
          user.email ?? ""
        );
      }
    }

    loadUser();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <header
      className="
        sticky
        top-0
        z-30
        flex
        h-20
        items-center
        justify-between
        border-b
        border-slate-200
        bg-white/95
        px-8
        backdrop-blur-xl
      "
    >

      {/* Kiri */}

      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-sm text-slate-500">
          Selamat datang ke PERMATA CMS
        </p>

      </div>


      {/* Kanan */}

      <div className="flex items-center gap-6">

        <button
          type="button"
          className="text-slate-500 transition hover:text-teal-500"
          aria-label="Notifikasi"
        >
          <Bell size={22} />
        </button>


        <div className="flex items-center gap-3">

          <CircleUserRound
            size={38}
            className="text-slate-700"
          />

          <div>

            <p className="font-semibold text-slate-800">
              Administrator
            </p>

            <p className="text-sm text-slate-500">
              {email}
            </p>

          </div>

        </div>


        <LogoutButton />

      </div>

    </header>
  );
}