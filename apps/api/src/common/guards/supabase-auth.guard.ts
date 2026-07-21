import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { createClient } from "@supabase/supabase-js";
import type { Request } from "express";
import { IS_PUBLIC_KEY } from "../decorators/public.decorator";
import { AuthService } from "../../auth/auth.service";

/**
 * Validates the Supabase-issued JWT on every request and attaches the
 * authenticated user + resolved businessId to the request object.
 *
 * Per docs/14-Project-Rules.md §1/§2: every endpoint is behind auth by default
 * (opt-out via @Public(), not opt-in) and every query must be scoped to the
 * authenticated business — this guard is what makes that scoping possible
 * downstream via req.businessId.
 */
export interface AuthenticatedRequest extends Request {
  userId: string;
  businessId: string;
}

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  private readonly supabase = createClient(
    process.env.SUPABASE_URL ?? "",
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  );

  constructor(
    private readonly reflector: Reflector,
    private readonly authService: AuthService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers["authorization"];

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedException({
        error: { code: "missing_token", message: "Authorization header required" },
      });
    }

    const token = authHeader.replace("Bearer ", "");
    const { data, error } = await this.supabase.auth.getUser(token);

    if (error || !data.user) {
      throw new UnauthorizedException({
        error: { code: "invalid_token", message: "Invalid or expired token" },
      });
    }

    const businessId = await this.authService.resolveBusinessId(data.user.id);
    if (!businessId) {
      // A Supabase user with no corresponding business/user row is a data-integrity
      // problem, not a normal auth failure — surfaced distinctly per Coding Standards §4.
      throw new UnauthorizedException({
        error: { code: "no_business_linked", message: "No business account linked to this user" },
      });
    }

    request.userId = data.user.id;
    request.businessId = businessId;

    return true;
  }
}
