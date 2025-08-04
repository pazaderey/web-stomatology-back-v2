import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";

import { AuthRole } from "./roles.enum";
import { ROLES_KEY } from "./authorization.decorator";
import { AppConfig } from "../app.config";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly configService: ConfigService<AppConfig>,
        private readonly reflector: Reflector,
        private readonly jwtService: JwtService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const httpContext = context.switchToHttp();
        const token = httpContext.getRequest().headers["x-access-token"];
        if (Array.isArray(token) || token === undefined) {
            return false;
        }

        const requiredRoles = this.reflector.getAllAndOverride<AuthRole[]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()],
        );

        let secretTokens: string[];
        if (
            requiredRoles &&
            requiredRoles.length === 1 &&
            requiredRoles[0] === AuthRole.ADMIN
        ) {
            secretTokens = [
                this.configService.getOrThrow<string>("ADMIN_TOKEN"),
            ];
        } else {
            secretTokens = [
                this.configService.getOrThrow<string>("ADMIN_TOKEN"),
                this.configService.getOrThrow<string>("SECRET_TOKEN"),
            ];
        }

        const payload = await Promise.any(
            secretTokens.map((secret) =>
                this.jwtService.verifyAsync(token, {
                    secret,
                }),
            ),
        );

        httpContext.getRequest()["username"] = payload.sub;
        return true;
    }
}
