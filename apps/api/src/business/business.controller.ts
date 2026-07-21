import { Body, Controller, Get, Patch } from "@nestjs/common";
import type { Business } from "@aibos/db";
import { CurrentBusiness } from "../common/decorators/current-business.decorator";
import { BusinessService } from "./business.service";
import { UpdateBusinessDto } from "./dto/update-business.dto";

/**
 * Implements docs/11-API-Documentation.md §3.1 (Auth & Business).
 * Every endpoint here is implicitly behind SupabaseAuthGuard, applied globally
 * in app.module.ts — see docs/14-Project-Rules.md §1 (auth is opt-out, not opt-in).
 */
@Controller("business")
export class BusinessController {
  constructor(private readonly businessService: BusinessService) {}

  @Get("me")
  getMe(@CurrentBusiness() businessId: string): Promise<Business> {
    return this.businessService.getById(businessId);
  }

  @Patch("me")
  updateMe(
    @CurrentBusiness() businessId: string,
    @Body() dto: UpdateBusinessDto,
  ): Promise<Business> {
    return this.businessService.update(businessId, dto);
  }

  // POST /business/me/whatsapp/connect — deferred to the sprint that implements
  // the WhatsApp Business API onboarding flow (docs/07-Product-Roadmap.md Phase 1).
  // Intentionally not stubbed with a fake response — see docs/14-Project-Rules.md §7:
  // don't introduce functionality ahead of the module actually being built.
}
