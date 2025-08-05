import {
    ForbiddenException,
    Injectable, Logger,
    NotFoundException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";

import { EmailService } from "../email/email.service";
import { UserService } from "../user/user.service";
import { AppConfig } from "../app.config";

@Injectable()
export class AuthService {
    private readonly logger = new Logger(AuthService.name);

    constructor(
        private readonly emailService: EmailService,
        private readonly configService: ConfigService<AppConfig>,
        private readonly jwtService: JwtService,
        private readonly userService: UserService,
    ) {}

    public async login(username: string, password: string): Promise<string> {
        this.logger.debug("AuthService.login() with login: " + username);
        const user = await this.userService.getByLogin(username);
        if (!user) {
            throw new NotFoundException();
        }

        const result = await this.userService.verifyPassword(
            password,
            user.password,
        );
        if (!result) {
            throw new ForbiddenException();
        }

        return this.generateToken(user.login);
    }

    public async invite(email: string): Promise<void> {
        this.logger.debug("AuthService.invite() with email: " + email);

        let login = email.toLowerCase().split("@")[0];
        let userPassword = await this.userService.create(login, undefined);

        if (userPassword === null) {
            const userCount = await this.userService.getCount(login);
            login = login + `_${userCount + 1}`;
            userPassword = await this.userService.create(login, undefined);
        }

        return await this.emailService.sendInvitation(
            email,
            login,
            userPassword!,
        );
    }

    private async generateToken(username: string): Promise<string> {
        this.logger.debug("AuthService.generateToken() with username: " + username);

        const payload = { sub: username };

        const secret =
            username === this.configService.getOrThrow("ADMIN_LOGIN")
                ? this.configService.getOrThrow("ADMIN_TOKEN")
                : this.configService.getOrThrow("SECRET_TOKEN");

        return this.jwtService.sign(payload, { secret, expiresIn: "1h" });
    }
}
