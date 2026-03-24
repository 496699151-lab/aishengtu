"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { GenerationTask } from "@/lib/types";

export function TaskDetailDialog({ task, trigger }: { task: GenerationTask; trigger: React.ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30" />
        <Dialog.Content className="fixed left-1/2 top-1/2 w-[92vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-[28px] bg-white p-6 shadow-soft">
          <Dialog.Title className="text-xl font-semibold">任务详情</Dialog.Title>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium">输入图片</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <img alt="商品图" className="aspect-square rounded-2xl object-cover" src={task.productImageUrl} />
                <img alt="场景图" className="aspect-square rounded-2xl object-cover" src={task.sceneImageUrl} />
              </div>
            </div>
            <div className="space-y-3 rounded-3xl bg-accent p-5">
              <p><span className="font-medium">状态：</span>{task.status}</p>
              <p><span className="font-medium">性别：</span>{task.gender}</p>
              <p><span className="font-medium">人种风格：</span>{task.ethnicityStyle}</p>
              <p><span className="font-medium">景别：</span>{task.shotType}</p>
              <p><span className="font-medium">表现风格：</span>{task.visualStyle}</p>
              {task.errorMessage ? <p className="text-sm text-red-600">失败原因：{task.errorMessage}</p> : null}
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm font-medium">结果图</p>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {task.results.map((result) => (
                <div key={result.id} className="rounded-3xl border border-border p-3">
                  <img alt={`结果图 ${result.sortOrder}`} className="aspect-[3/4] rounded-2xl object-cover" src={result.imageUrl} />
                  <a className="mt-3 block rounded-2xl bg-primary px-4 py-3 text-center text-sm text-primary-foreground" download href={result.imageUrl} target="_blank">
                    下载单张
                  </a>
                </div>
              ))}
            </div>
          </div>
          <Dialog.Close className="mt-6 rounded-2xl border border-border px-4 py-3 text-sm">关闭</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
