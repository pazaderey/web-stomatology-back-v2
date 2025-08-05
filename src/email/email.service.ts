import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MailerService } from "@nestjs-modules/mailer";
import { AppConfig } from "../app.config";

@Injectable()
export class EmailService {
    private readonly logger = new Logger(EmailService.name);

    constructor(
        private readonly mailerService: MailerService,
        private readonly configService: ConfigService<AppConfig>,
    ) {}

    public async sendInvitation(
        to: string,
        login: string,
        password: string,
    ): Promise<any> {
        return await this.mailerService.sendMail({
            from: this.configService.get<string>("EMAIL_USER"),
            to,
            subject: "Dent.io Invitation",
            template: "invite.ejs",
            context: {
                login,
                password,
            },
        }).then(() => this.logger.debug("EmailService.sendInvitation() sent to: " + to));
    }
}
