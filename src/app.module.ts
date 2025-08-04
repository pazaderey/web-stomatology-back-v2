import path from "node:path";

import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MailerModule } from "@nestjs-modules/mailer";
import { EjsAdapter } from "@nestjs-modules/mailer/dist/adapters/ejs.adapter";

import { OAuth2Client } from "google-auth-library";

import { AuthModule } from "./auth/auth.module";
import { UserModule } from "./user/user.module";
import { NonNullQueryPipe } from "./pipes/non-null-query.pipe";
import { MongooseModule } from "@nestjs/mongoose";
import { DetectionController } from './detection/detection.controller';
import { DetectionModule } from './detection/detection.module';
import { ArticleModule } from './article/article.module';
import { ReviewModule } from './review/review.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath: "../.env",
            isGlobal: true
        }),
        MailerModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => {
                const clientId = configService.get<string>("CLIENT_ID");
                const clientSecret = configService.get<string>("CLIENT_SECRET");

                const oAuth2Client = new OAuth2Client({
                    clientId,
                    clientSecret,
                    redirectUri: configService.get<string>("REDIRECT_URI"),
                });

                return {
                    transport: {
                        service: "gmail",
                        auth: {
                            service: "gmail",
                            auth: {
                                type: "OAUTH2",
                                user: configService.get<string>("EMAIL_USER"),
                                clientId,
                                clientSecret,
                                refreshToken:
                                    configService.get<string>("REFRESH_TOKEN"),
                                accessToken: await oAuth2Client
                                    .getAccessToken()
                                    .then((t) => t.token),
                            },
                        },
                    },
                    template: {
                        dir: path.join(
                            process.cwd(),
                            "src",
                            "email",
                            "templates",
                        ),
                        adapter: new EjsAdapter(),
                    },
                };
            },
        }),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                const dbHost = configService.getOrThrow<string>("DB_HOST");
                const dbPort = configService.getOrThrow<string>("DB_PORT");

                return {
                    uri: `mongodb://${dbHost}:${dbPort}`,
                };
            },
        }),
        AuthModule,
        UserModule,
        DetectionModule,
        ArticleModule,
        ReviewModule,
    ],
})
export class AppModule {}
