import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma/prisma.service";
import { StorageService } from "./storage/storage.service";
import { SupabaseService } from "./storage/supabase.service";

@Global()
@Module({
  providers: [PrismaService, StorageService, SupabaseService],
  exports: [PrismaService, StorageService, SupabaseService],
})
export class CoreModule {}
