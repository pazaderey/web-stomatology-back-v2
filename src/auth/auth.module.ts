import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { EmailModule } from "../email/email.module";
import { UserModule } from "../user/user.module";
import { AuthGuard } from "./auth.guard";


@Module({
    providers: [AuthService, AuthGuard],
    controllers: [AuthController],
    imports: [
        ConfigModule.forRoot({
            envFilePath: "../.env",
        }),
        JwtModule,
        EmailModule,
        UserModule
    ],
})
export class AuthModule {
}
