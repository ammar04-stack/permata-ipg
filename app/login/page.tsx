"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/auth/client";

export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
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
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
      >
        <h1 className="mb-8 text-center text-3xl font-bold text-slate-800">
          Login PERMATA IPG
        </h1>

        <div className="space-y-5">
            <label className="mb-2 block font-medium text-slate-700">
                Email
             </label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none"
          />

            <label className="mb-2 mt-5 block font-medium text-slate-700">
             Kata Laluan
          </label>
          <input
            type="password"
            placeholder="Kata Laluan"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none"
          />

          <button
            disabled={loading}
            className="w-full rounded-xl bg-teal-500 p-3 font-semibold text-white hover:bg-teal-600"
          >
            {loading ? "Sedang Log Masuk..." : "Log Masuk"}
          </button>
        </div>
      </form>
    </div>
  );
}