import { Injectable } from "@nestjs/common";
import { prisma, type Business } from "@aibos/db";
import type { UpdateBusinessDto } from "./dto/update-business.dto";

/**
 * All Prisma access for the business module lives here, not in the service.
 * Per docs/13-Coding-Standards.md §1: "own controllers, services, DTOs, and
 * Prisma repository layer" per module.
 */
@Injectable()
export class BusinessRepository {
  findById(id: string): Promise<Business | null> {
    return prisma.business.findUnique({ where: { id } });
  }

  update(id: string, dto: UpdateBusinessDto): Promise<Business> {
    return prisma.business.update({
      where: { id },
      data: {
        name: dto.name,
        category: dto.category,
        currency: dto.currency,
        whatsappNumber: dto.whatsappNumber,
      },
    });
  }
}
