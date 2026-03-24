import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Queue, Worker } from "bullmq";
import Redis from "ioredis";
import { PrismaService } from "../prisma/prisma.service";
import { AiService } from "../ai/ai.service";
import { StorageService } from "../storage/storage.service";

@Injectable()
export class QueueService implements OnModuleInit, OnModuleDestroy {
  private readonly connection = new Redis({
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: Number(process.env.REDIS_PORT || 6379),
    maxRetriesPerRequest: null,
  });

  private readonly queue = new Queue("generation-jobs", {
    connection: this.connection,
  });

  private worker?: Worker;

  constructor(
    private readonly prisma: PrismaService,
    private readonly aiService: AiService,
    private readonly storageService: StorageService,
  ) {}

  async onModuleInit() {
    this.worker = new Worker(
      "generation-jobs",
      async (job) => {
        const taskId = String(job.data.taskId);
        const task = await this.prisma.generationTask.findUnique({ where: { id: taskId } });
        if (!task) {
          return;
        }

        await this.prisma.generationTask.update({
          where: { id: taskId },
          data: { status: "processing", errorMessage: null },
        });

        try {
          const images = await this.aiService.generateImages({
            taskId,
            productImageUrl: task.productImageUrl,
            sceneImageUrl: task.sceneImageUrl,
            gender: task.gender,
            ethnicityStyle: task.ethnicityStyle,
            shotType: task.shotType,
            visualStyle: task.visualStyle,
          });

          await this.prisma.generationResult.deleteMany({ where: { taskId } });

          for (const [index, imageBuffer] of images.entries()) {
            const imageUrl = await this.storageService.uploadBuffer(
              `results/${taskId}`,
              imageBuffer,
              `variant-${index + 1}.svg`,
              "image/svg+xml",
            );

            await this.prisma.generationResult.create({
              data: {
                taskId,
                imageUrl,
                sortOrder: index + 1,
              },
            });
          }

          await this.prisma.generationTask.update({
            where: { id: taskId },
            data: { status: "succeeded" },
          });
        } catch (error) {
          await this.prisma.generationTask.update({
            where: { id: taskId },
            data: {
              status: "failed",
              errorMessage: error instanceof Error ? error.message : "Generation failed",
            },
          });
          throw error;
        }
      },
      { connection: this.connection },
    );
  }

  async onModuleDestroy() {
    await this.worker?.close();
    await this.queue.close();
    await this.connection.quit();
  }

  async addGenerationJob(taskId: string) {
    await this.queue.add("generate", { taskId }, { attempts: 2, removeOnComplete: 20, removeOnFail: 50 });
  }
}
