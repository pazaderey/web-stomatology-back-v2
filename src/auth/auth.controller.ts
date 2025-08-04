import {
    Body,
    Controller,
    HttpCode,
    HttpStatus,
    Post,
    Query,
    UnauthorizedException,
} from "@nestjs/common";

import { AuthService } from "./auth.service";
import { Authorization } from "./authorization.decorator";
import { LoginDto } from "./dto/login.dto";

@Controller("auth")
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @HttpCode(HttpStatus.OK)
    @Post("login")
    async login(@Body() loginDto: LoginDto): Promise<{ token: string }> {
        try {
            const token = await this.authService.login(
                loginDto.login,
                loginDto.password,
            );
            return { token };
        } catch (ex) {
            throw new UnauthorizedException(ex);
        }
    }

    @HttpCode(HttpStatus.OK)
    @Authorization()
    @Post("invite")
    async invite(@Query("email") email: string): Promise<void> {
        return await this.authService.invite(email);
    }
}
