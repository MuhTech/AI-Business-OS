import { IsEmail, IsIn, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

/**
 * Maps to POST /v1/auth/signup — docs/11-API-Documentation.md §3.1.
 * Creates the Supabase Auth user AND the corresponding businesses/users rows
 * in one flow, per docs/09-System-Architecture.md.
 */
export class SignupDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsString()
  @MaxLength(200)
  businessName!: string;

  @IsOptional()
  @IsIn(["boutique", "electronics", "salon", "wholesale", "other"])
  category?: string;

  @IsString()
  @MaxLength(3)
  currency!: string;

  @IsString()
  @MaxLength(2)
  country!: string;
}
