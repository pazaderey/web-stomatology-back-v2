import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { MailerModule } from "@nestjs-modules/mailer";
import { EmailService } from "./email.service";

@Module({
    exports: [EmailService],
    providers: [EmailService],
    imports: [ConfigModule, MailerModule],
})
export class EmailModule {}
