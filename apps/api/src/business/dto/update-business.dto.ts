import { IsOptional, IsString, MaxLength } from "class-validator";

/**
 * Maps to PATCH /v1/business/me — docs/11-API-Documentation.md §3.1
 */
export class UpdateBusinessDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  category?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3)
  currency?: string;

  @IsOptional()
  @IsString()
  whatsappNumber?: string;
}
