import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { StorageService } from "../storage/storage.service";
import { QueueService } from "../queue/queue.service";
import { CreateTaskDto } from "./dto/create-task.dto";

@Injectable()
export class TasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageService,
    private readonly queueService: QueueService,
  ) {}

  async create(userId: string, dto: CreateTaskDto, productImage: Express.Multer.File | undefined, sceneImage: Express.Multer.File | undefined) {
    if (!productImage || !sceneImage) {
      throw new BadRequestException("Product image and scene image are required");
    }

    const taskFolder = `${userId}/${Date.now()}`;
    const productImageUrl = await this.storageService.uploadBuffer(
      `inputs/${taskFolder}`,
      productImage,
      `product-${productImage.originalname}`,
      productImage.mimetype,
    );
    const sceneImageUrl = await this.storageService.uploadBuffer(
      `inputs/${taskFolder}`,
      sceneImage,
      `scene-${sceneImage.originalname}`,
      sceneImage.mimetype,
    );

    const task = await this.prisma.generationTask.create({
      data: {
        userId,
        status: "queued",
        gender: dto.gender,
        ethnicityStyle: dto.ethnicityStyle,
        shotType: dto.shotType,
        visualStyle: dto.visualStyle,
        productImageUrl,
        sceneImageUrl,
      },
    });

    await this.queueService.addGenerationJob(task.id);
    return this.findOne(userId, task.id);
  }

  async list(userId: string) {
    return this.prisma.generationTask.findMany({
      where: { userId },
      include: { results: { orderBy: { sortOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOne(userId: string, taskId: string) {
    const task = await this.prisma.generationTask.findFirst({
      where: { id: taskId, userId },
      include: { results: { orderBy: { sortOrder: "asc" } } },
    });

    if (!task) {
      throw new NotFoundException("Task not found");
    }

    return task;
  }

  async retry(userId: string, taskId: string) {
    const task = await this.findOne(userId, taskId);
    await this.prisma.generationTask.update({
      where: { id: task.id },
      data: { status: "queued", errorMessage: null },
    });
    await this.queueService.addGenerationJob(task.id);
    return this.findOne(userId, task.id);
  }
}
