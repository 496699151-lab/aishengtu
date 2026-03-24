"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { api } from "@/lib/api";

const navItems = [
  { href: "/workspace", label: "生成工作台" },
  { href: "/history", label: "历史记录" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [email, setEmail] = useState<string>("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem("fashion-token");
    if (!token) {
      router.replace("/login");
      return;
    }

    api.me()
      .then((user) => setEmail(user.email))
      .catch(() => {
        window.localStorage.removeItem("fashion-token");
        router.replace("/login");
      })
      .finally(() => setChecking(false));
  }, [router]);

  if (checking) {
    return <div className="flex min-h-screen items-center justify-center text-muted-foreground">正在验证登录状态...</div>;
  }

  return (
    <div className="min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl gap-6 md:grid-cols-[240px_1fr]">
        <aside className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">AI Fashion Studio</p>
            <h1 className="mt-3 text-2xl font-semibold">运营工作台</h1>
            <p className="mt-2 text-sm text-muted-foreground">{email}</p>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-2xl px-4 py-3 text-sm transition ${pathname === item.href ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground hover:bg-secondary"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            className="mt-8 w-full rounded-2xl border border-border px-4 py-3 text-sm text-foreground transition hover:bg-accent"
            onClick={() => {
              window.localStorage.removeItem("fashion-token");
              router.replace("/login");
            }}
          >
            退出登录
          </button>
        </aside>
        <main className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-soft backdrop-blur md:p-8">{children}</main>
      </div>
    </div>
  );
}
