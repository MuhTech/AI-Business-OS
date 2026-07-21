import { Injectable, NotFoundException } from "@nestjs/common";
import type { Business } from "@aibos/db";
import { BusinessRepository } from "./business.repository";
import type { UpdateBusinessDto } from "./dto/update-business.dto";

@Injectable()
export class BusinessService {
  constructor(private readonly businessRepository: BusinessRepository) {}

  async getById(businessId: string): Promise<Business> {
    const business = await this.businessRepository.findById(businessId);
    if (!business) {
      // Per docs/13-Coding-Standards.md §4: typed exceptions, never raw error objects.
      throw new NotFoundException({
        error: { code: "business_not_found", message: "Business not found" },
      });
    }
    return business;
  }

  async update(businessId: string, dto: UpdateBusinessDto): Promise<Business> {
    // Confirms the business exists (and is the caller's own, via businessId scoping
    // upstream in the guard) before attempting the update.
    await this.getById(businessId);
    return this.businessRepository.update(businessId, dto);
  }
}
