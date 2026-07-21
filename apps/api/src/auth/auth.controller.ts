import { Body, Controller, Post } from "@nestjs/common";
import { Public } from "../common/decorators/public.decorator";
import { AuthService } from "./auth.service";
import { SignupDto } from "./dto/signup.dto";

/**
 * Implements docs/11-API-Documentation.md §3.1 (Auth & Business).
 */
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public() // signup happens before a token exists — the one sanctioned public route besides webhooks
  @Post("signup")
  signup(@Body() dto: SignupDto): Promise<{ userId: string; businessId: string }> {
    return this.authService.signup(dto);
  }
}
