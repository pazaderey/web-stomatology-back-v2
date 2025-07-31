import { Injectable } from "@nestjs/common";
import { EmailService } from "../email/email.service";

@Injectable()
export class AuthService {
    constructor(private readonly emailService: EmailService) {
    }

    public async login(username: string, password: string): Promise<string> {
    }

    public async invite(email: string): Promise<void> {
        let login = email.toLowerCase().split('@')[0];

        return await this.emailService.send(email, login)
    }

    private async generateToken(username: string, password: string): Promise<string> {}
}
