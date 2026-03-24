import { IsIn, IsString } from "class-validator";

export class CreateTaskDto {
  @IsString()
  @IsIn(["male", "female"])
  gender!: string;

  @IsString()
  @IsIn(["asian", "western"])
  ethnicityStyle!: string;

  @IsString()
  @IsIn(["half-body", "full-body"])
  shotType!: string;

  @IsString()
  @IsIn(["studio", "lifestyle"])
  visualStyle!: string;
}
