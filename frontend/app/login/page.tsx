import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <div className="grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="hidden md:block">
          <p className="text-xs uppercase tracking-[0.4em] text-primary">Minimal SaaS Interface</p>
          <h2 className="mt-6 max-w-2xl text-5xl font-semibold leading-tight">让内部运营在几分钟内完成服装图到模特穿搭图的生成。</h2>
          <p className="mt-6 max-w-xl text-base text-muted-foreground">系统支持注册登录、任务状态轮询、历史记录回看与单张下载，后端预留 Nano Banana 接入位。</p>
        </div>
        <AuthForm />
      </div>
    </div>
  );
}
