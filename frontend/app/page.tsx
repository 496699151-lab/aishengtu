"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = window.localStorage.getItem("fashion-token");
    router.replace(token ? "/workspace" : "/login");
  }, [router]);

  return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
}
