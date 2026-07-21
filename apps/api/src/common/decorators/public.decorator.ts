import { SetMetadata } from "@nestjs/common";

/**
 * Marks a route as not requiring the SupabaseAuthGuard.
 * Per docs/14-Project-Rules.md §1: auth is opt-out, not opt-in — this decorator
 * is the ONLY sanctioned way to skip it, and should only be used for:
 *   - webhook endpoints (verified by provider signature instead, see WebhookSignatureGuard)
 *   - health checks
 * Do not use this decorator as a shortcut during development and forget to remove it.
 */
export const IS_PUBLIC_KEY = "isPublic";
export const Public = (): ReturnType<typeof SetMetadata> => SetMetadata(IS_PUBLIC_KEY, true);
