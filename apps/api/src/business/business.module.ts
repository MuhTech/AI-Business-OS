import { Module } from "@nestjs/common";
import { BusinessController } from "./business.controller";
import { BusinessService } from "./business.service";
import { BusinessRepository } from "./business.repository";

@Module({
  controllers: [BusinessController],
  providers: [BusinessService, BusinessRepository],
  exports: [BusinessService], // other modules (e.g. ai-copilot) may need business profile data
})
export class BusinessModule {}
