import { Injectable } from "@nestjs/common";
import { EmailService } from "../email/email.service";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {

    constructor(
        private readonly emailService: EmailService,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
    ) {
    }

    public async login(username: string, password: string): Promise<string> {
    }

    public async invite(email: string): Promise<void> {
        let login = email.toLowerCase().split('@')[0];

        return await this.emailService.send(email, login)
    }

    private async generateToken(username: string): Promise<string> {
        const payload = { userLogin: username };

        const secret =
            username === this.configService.getOrThrow("ADMIN_LOGIN")
                ? this.configService.getOrThrow("ADMIN_TOKEN")
                : this.configService.getOrThrow("SECRET_TOKEN");

        return this.jwtService.sign(payload, { secret, expiresIn: "1h" });
    }
}
