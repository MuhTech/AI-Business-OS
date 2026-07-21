import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AuthenticatedRequest } from "../guards/supabase-auth.guard";

/**
 * Injects the authenticated request's businessId into a handler.
 * Every repository call downstream should be filtered by this value —
 * per docs/14-Project-Rules.md §2, cross-tenant data leakage is a "never" rule,
 * not a bug class we accept and fix later.
 *
 * Usage: findAll(@CurrentBusiness() businessId: string) { ... }
 */
export const CurrentBusiness = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    return request.businessId;
  },
);
