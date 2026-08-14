"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/auth/client";

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12">

      <form
        onSubmit={handleLogin}
        className="
          w-full
          max-w-[560px]
          rounded-3xl
          bg-white
          px-10
          py-12
          shadow-2xl
          md:px-12
          md:py-14
        "
      >

        {/* Tajuk */}

        <h1 className="mb-10 text-center text-4xl font-bold text-slate-800">
          Login PERMATA IPG
        </h1>


        <div className="space-y-7">

          {/* Email */}

          <div>

            <label className="mb-2 block text-lg font-medium text-slate-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                px-4
                py-3.5
                text-slate-800
                placeholder:text-slate-400
                transition
                focus:border-teal-500
                focus:outline-none
                focus:ring-2
                focus:ring-teal-500/20
              "
            />

          </div>


          {/* Kata Laluan */}

          <div>

            <label className="mb-2 block text-lg font-medium text-slate-700">
              Kata Laluan
            </label>

            <input
              type="password"
              placeholder="Kata Laluan"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              className="
                w-full
                rounded-xl
                border
                border-slate-300
                bg-white
                px-4
                py-3.5
                text-slate-800
                placeholder:text-slate-400
                transition
                focus:border-teal-500
                focus:outline-none
                focus:ring-2
                focus:ring-teal-500/20
              "
            />

          </div>


          {/* Butang */}

          <button
            type="submit"
            disabled={loading}
            className="
              mt-2
              w-full
              rounded-xl
              bg-teal-500
              px-5
              py-3.5
              text-lg
              font-semibold
              text-white
              transition
              hover:bg-teal-600
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {loading
              ? "Sedang Log Masuk..."
              : "Log Masuk"}
          </button>

<Link
  href="/"
  className="
    flex
    w-full
    items-center
    justify-center
    rounded-xl
    border
    border-slate-300
    bg-white
    px-5
    py-3
    font-semibold
    !text-slate-700
    transition-all
    duration-300
    hover:border-teal-500
    hover:bg-teal-50
    hover:!text-teal-600
  "
>
  ← Kembali ke Laman Utama
</Link>

        </div>

      </form>

    </main>
  );
}