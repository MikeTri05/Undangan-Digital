"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [gagal, setGagal] = useState(false);

  async function masuk(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setGagal(false);
    const { error } = await createClient().auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setGagal(true);
      return;
    }
    router.replace("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-6 text-stone-800">
      <form onSubmit={masuk} className="grid w-full max-w-sm gap-4 rounded-2xl border border-stone-200 bg-white p-8">
        <h1 className="text-xl font-semibold">Masuk Admin</h1>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="rounded-xl border border-stone-300 px-4 py-2"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="rounded-xl border border-stone-300 px-4 py-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-stone-900 px-5 py-2.5 text-stone-50 hover:bg-stone-700 disabled:opacity-60"
        >
          {loading ? "Masuk..." : "Masuk"}
        </button>
        {gagal && <p className="text-center text-sm text-red-600">Email atau password salah.</p>}
      </form>
    </main>
  );
}