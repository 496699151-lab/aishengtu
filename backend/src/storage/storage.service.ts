import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { randomUUID } from "crypto";
import { SupabaseService } from "./supabase.service";

@Injectable()
export class StorageService {
  private readonly bucket = "fashion-assets";

  constructor(private readonly supabaseService: SupabaseService) {}

  async uploadBuffer(folder: string, file: Express.Multer.File | Buffer, fileName?: string, contentType = "image/png") {
    const buffer = Buffer.isBuffer(file) ? file : file.buffer;
    const path = `${folder}/${fileName || randomUUID()}`;
    const { error } = await this.supabaseService.admin.storage
      .from(this.bucket)
      .upload(path, buffer, {
        contentType,
        upsert: true,
      });

    if (error) {
      throw new InternalServerErrorException(error.message);
    }

    const { data } = this.supabaseService.admin.storage.from(this.bucket).getPublicUrl(path);
    return data.publicUrl;
  }
}
