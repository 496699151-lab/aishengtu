"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const payload = mode === "login" ? await api.login(email, password) : await api.register(email, password);
      window.localStorage.setItem("fashion-token", payload.accessToken);
      toast.success(mode === "login" ? "登录成功" : "注册成功");
      router.replace("/workspace");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "提交失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-soft backdrop-blur">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">Internal Access</p>
      <h1 className="mt-4 text-3xl font-semibold">AI 服装生成系统</h1>
      <p className="mt-3 text-sm text-muted-foreground">上传白底商品图和场景图，批量生成 3 张模特穿搭图。</p>

      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <input
          className="w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
          type="email"
          placeholder="邮箱"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
          type="password"
          placeholder="密码（至少 6 位）"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        <button
          className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "提交中..." : mode === "login" ? "登录" : "注册"}
        </button>
      </form>

      <button
        className="mt-4 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        onClick={() => setMode(mode === "login" ? "register" : "login")}
        type="button"
      >
        {mode === "login" ? "没有账号？去注册" : "已有账号？去登录"}
      </button>
    </div>
  );
}
