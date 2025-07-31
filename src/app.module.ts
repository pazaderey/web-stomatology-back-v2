import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { ConfigModule } from "@nestjs/config";
import { EmailService } from './email/email.service';
import { EmialModule } from './emial/emial.module';
import { EmailModule } from './email/email.module';

@Module({
    imports: [AuthModule, ConfigModule.forRoot({
        envFilePath: "../.env"
    }), EmialModule, EmailModule],
    controllers: [AppController],
    providers: [AppService, EmailService],
})
export class AppModule {}
