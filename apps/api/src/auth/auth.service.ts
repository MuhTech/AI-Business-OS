import { ConflictException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { createClient } from "@supabase/supabase-js";
import { prisma } from "@aibos/db";
import type { SignupDto } from "./dto/signup.dto";

/**
 * Owns the Supabase Auth <-> businesses/users linkage.
 * Per ADR-005 (docs/15-Decision-Log.md): Supabase issues and manages the JWT;
 * our database only stores a users row keyed on the Supabase user id.
 */
@Injectable()
export class AuthService {
  private readonly supabase = createClient(
    process.env.SUPABASE_URL ?? "",
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  );

  async signup(dto: SignupDto): Promise<{ userId: string; businessId: string }> {
    const { data, error } = await this.supabase.auth.admin.createUser({
      email: dto.email,
      password: dto.password,
      email_confirm: true,
    });

    if (error || !data.user) {
      // Coding Standards §4: specific fallback, not a swallowed error.
      if (error?.message.toLowerCase().includes("already registered")) {
        throw new ConflictException({
          error: { code: "email_taken", message: "An account with this email already exists" },
        });
      }
      throw new InternalServerErrorException({
        error: { code: "signup_failed", message: "Could not create account" },
      });
    }

    // Business + user rows created in a transaction — never leave a Supabase auth
    // user without a corresponding business/user row, per Project Rules §2
    // (no silently dropped/half-completed state on a customer-facing action).
    const result = await prisma.$transaction(async (tx) => {
      const business = await tx.business.create({
        data: {
          name: dto.businessName,
          category: dto.category,
          country: dto.country,
          currency: dto.currency,
        },
      });

      await tx.user.create({
        data: {
          id: data.user!.id,
          businessId: business.id,
          email: dto.email,
          role: "owner",
        },
      });

      return business;
    });

    return { userId: data.user.id, businessId: result.id };
  }

  /**
   * Resolves businessId for an already-authenticated Supabase user.
   * Used by SupabaseAuthGuard to populate request.businessId (see TODO there).
   */
  async resolveBusinessId(supabaseUserId: string): Promise<string | null> {
    const user = await prisma.user.findUnique({
      where: { id: supabaseUserId },
      select: { businessId: true },
    });
    return user?.businessId ?? null;
  }
}
