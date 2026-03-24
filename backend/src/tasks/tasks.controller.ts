import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { CurrentUser } from "../common/current-user.decorator";
import { JwtAuthGuard } from "../common/jwt-auth.guard";
import { CreateTaskDto } from "./dto/create-task.dto";
import { TasksService } from "./tasks.service";

@Controller("tasks")
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: "productImage", maxCount: 1 },
      { name: "sceneImage", maxCount: 1 },
    ]),
  )
  create(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateTaskDto,
    @UploadedFiles()
    files: {
      productImage?: Express.Multer.File[];
      sceneImage?: Express.Multer.File[];
    },
  ) {
    return this.tasksService.create(user.id, dto, files.productImage?.[0], files.sceneImage?.[0]);
  }

  @Get()
  list(@CurrentUser() user: { id: string }) {
    return this.tasksService.list(user.id);
  }

  @Get(":id")
  detail(@CurrentUser() user: { id: string }, @Param("id") taskId: string) {
    return this.tasksService.findOne(user.id, taskId);
  }

  @Post(":id/retry")
  retry(@CurrentUser() user: { id: string }, @Param("id") taskId: string) {
    return this.tasksService.retry(user.id, taskId);
  }
}
