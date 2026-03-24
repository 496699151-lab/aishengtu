import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "./auth/auth.module";
import { TasksModule } from "./tasks/tasks.module";
import { QueueModule } from "./queue/queue.module";
import { AiModule } from "./ai/ai.module";
import { CoreModule } from "./core.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({
      global: true,
      secret: process.env.SUPABASE_JWT_SECRET || "dev-secret",
      signOptions: { expiresIn: "7d" },
    }),
    CoreModule,
    AuthModule,
    TasksModule,
    QueueModule,
    AiModule,
  ],
})
export class AppModule {}
