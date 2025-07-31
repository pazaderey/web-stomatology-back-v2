import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { EmailModule } from "../email/email.module";


@Module({
    providers: [AuthService],
    controllers: [AuthController],
    imports: [
        ConfigModule.forRoot({
            envFilePath: "../.env",
        }),
        JwtModule,
        EmailModule,
    ],
})
export class AuthModule {
}
