"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { TaskDetailDialog } from "@/components/task-detail-dialog";
import { api } from "@/lib/api";
import { GenerationTask } from "@/lib/types";

export default function HistoryPage() {
  const [tasks, setTasks] = useState<GenerationTask[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const data = await api.listTasks();
      setTasks(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "加载历史失败");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleRetry(id: string) {
    try {
      await api.retryTask(id);
      toast.success("任务已重新排队");
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "重试失败");
    }
  }

  return (
    <AppShell>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">History</p>
          <h2 className="mt-3 text-3xl font-semibold">历史记录</h2>
          <p className="mt-2 text-sm text-muted-foreground">查看全部任务、失败原因和生成结果。</p>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-[28px] border border-border">
        <table className="min-w-full bg-white text-left text-sm">
          <thead className="bg-accent text-muted-foreground">
            <tr>
              <th className="px-4 py-4">时间</th>
              <th className="px-4 py-4">状态</th>
              <th className="px-4 py-4">参数</th>
              <th className="px-4 py-4">结果数</th>
              <th className="px-4 py-4">操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>加载中...</td></tr>
            ) : tasks.length === 0 ? (
              <tr><td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>暂无历史任务</td></tr>
            ) : tasks.map((task) => (
              <tr key={task.id} className="border-t border-border align-top">
                <td className="px-4 py-4">{new Date(task.createdAt).toLocaleString()}</td>
                <td className="px-4 py-4 capitalize">{task.status}</td>
                <td className="px-4 py-4 text-muted-foreground">{task.gender} / {task.ethnicityStyle} / {task.shotType} / {task.visualStyle}</td>
                <td className="px-4 py-4">{task.results.length}</td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-3">
                    <TaskDetailDialog task={task} trigger={<button className="rounded-2xl border border-border px-4 py-2">详情</button>} />
                    <button className="rounded-2xl bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50" disabled={task.status === "processing"} onClick={() => handleRetry(task.id)}>
                      重试
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
