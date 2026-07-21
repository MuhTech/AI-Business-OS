import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerModule, ThrottlerGuard } from "@nestjs/throttler";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./auth/auth.module";
import { BusinessModule } from "./business/business.module";
import { HealthController } from "./health/health.controller";
import { SupabaseAuthGuard } from "./common/guards/supabase-auth.guard";

/**
 * Sprint 1 scope only (docs/07-Product-Roadmap.md): Auth + Business + Health.
 * Do not import inventory/orders/etc. modules here until their sprint arrives
 * and they're actually implemented — see the README.md stubs in each folder
 * and docs/14-Project-Rules.md §7.
 */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // docs/11-API-Documentation.md §4: 60 requests/minute per business (approximated
    // per-IP here until per-business throttling is wired in Sprint 2+).
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
    AuthModule,
    BusinessModule,
  ],
  controllers: [HealthController],
  providers: [
    // Global auth guard — every route requires a valid Supabase JWT unless
    // explicitly marked @Public() (docs/14-Project-Rules.md §1).
    { provide: APP_GUARD, useClass: SupabaseAuthGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
