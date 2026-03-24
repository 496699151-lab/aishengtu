"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { TaskDetailDialog } from "@/components/task-detail-dialog";
import { api } from "@/lib/api";
import { GenerationTask } from "@/lib/types";

const presets = {
  gender: [
    { label: "女", value: "female" },
    { label: "男", value: "male" },
  ],
  ethnicityStyle: [
    { label: "亚洲", value: "asian" },
    { label: "欧美", value: "western" },
  ],
  shotType: [
    { label: "半身", value: "half-body" },
    { label: "全身", value: "full-body" },
  ],
  visualStyle: [
    { label: "电商棚拍", value: "studio" },
    { label: "生活方式", value: "lifestyle" },
  ],
};

export default function WorkspacePage() {
  const [tasks, setTasks] = useState<GenerationTask[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const activeTask = useMemo(() => tasks[0], [tasks]);

  async function loadTasks() {
    try {
      const data = await api.listTasks();
      setTasks(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "加载任务失败");
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (!tasks.some((task) => task.status === "queued" || task.status === "processing")) {
      return;
    }

    const timer = window.setInterval(loadTasks, 4000);
    return () => window.clearInterval(timer);
  }, [tasks]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);

    try {
      const task = await api.createTask(formData);
      setTasks((current) => [task, ...current]);
      toast.success("任务已提交，开始生成");
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "创建任务失败");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Generation Flow</p>
          <h2 className="mt-3 text-3xl font-semibold">生成工作台</h2>
          <p className="mt-2 text-sm text-muted-foreground">上传 1 张白底商品图和 1 张场景图，系统会一次返回 3 张模特穿搭图。</p>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="rounded-[24px] border border-dashed border-border bg-accent p-5">
                <span className="mb-2 block text-sm font-medium">白底商品图</span>
                <input accept="image/*" name="productImage" required type="file" />
              </label>
              <label className="rounded-[24px] border border-dashed border-border bg-accent p-5">
                <span className="mb-2 block text-sm font-medium">场景图</span>
                <input accept="image/*" name="sceneImage" required type="file" />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <select className="rounded-2xl border border-border bg-background px-4 py-3" defaultValue="female" name="gender">
                {presets.gender.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
              <select className="rounded-2xl border border-border bg-background px-4 py-3" defaultValue="asian" name="ethnicityStyle">
                {presets.ethnicityStyle.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
              <select className="rounded-2xl border border-border bg-background px-4 py-3" defaultValue="half-body" name="shotType">
                {presets.shotType.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
              <select className="rounded-2xl border border-border bg-background px-4 py-3" defaultValue="studio" name="visualStyle">
                {presets.visualStyle.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
            </div>

            <button className="rounded-2xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:opacity-60" disabled={submitting} type="submit">
              {submitting ? "提交中..." : "生成 3 张穿搭图"}
            </button>
          </form>
        </section>

        <section className="rounded-[28px] bg-accent p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">最近任务</p>
              <p className="text-sm text-muted-foreground">自动轮询进行中的任务</p>
            </div>
            {activeTask ? (
              <TaskDetailDialog task={activeTask} trigger={<button className="rounded-2xl border border-border px-4 py-2 text-sm">查看详情</button>} />
            ) : null}
          </div>

          {activeTask ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-3xl bg-white p-4">
                <p className="text-sm text-muted-foreground">任务状态</p>
                <p className="mt-2 text-2xl font-semibold capitalize">{activeTask.status}</p>
                {activeTask.errorMessage ? <p className="mt-2 text-sm text-red-600">{activeTask.errorMessage}</p> : null}
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {activeTask.results.length > 0 ? activeTask.results.map((result) => (
                  <a key={result.id} className="rounded-3xl bg-white p-3" download href={result.imageUrl} target="_blank">
                    <img alt={`result-${result.sortOrder}`} className="aspect-[3/4] rounded-2xl object-cover" src={result.imageUrl} />
                    <span className="mt-3 block text-center text-sm font-medium">下载结果图 {result.sortOrder}</span>
                  </a>
                )) : (
                  <div className="col-span-3 rounded-3xl border border-dashed border-border bg-white p-8 text-center text-sm text-muted-foreground">
                    结果图会在这里出现
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-3xl border border-dashed border-border bg-white p-10 text-center text-sm text-muted-foreground">还没有任务，先创建第一条生成任务。</div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
