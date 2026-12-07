"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const halamanLogin = pathname === "/admin/login";
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    if (halamanLogin) return;
    createClient()
      .auth.getSession()
      .then(({ data }) => {
        if (!data.session) router.replace("/admin/login");
        else setSiap(true);
      });
  }, [halamanLogin, router]);

  if (halamanLogin) return <>{children}</>;
  if (!siap) return <p className="p-8 text-sm text-stone-500">Memuat...</p>;

  async function keluar() {
    await createClient().auth.signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/admin" className="font-semibold">
            Admin Undangan
          </Link>
          <button onClick={keluar} className="text-sm text-stone-500 hover:text-stone-900">
            Keluar
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}