import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";

import { DetectionService } from "./detection.service";
import { DetectionController } from "./detection.controller";
import { UserModule } from "../user/user.module";
import { UserDetection, UserDetectionSchema } from "../user/schema/user-detection.schema";
import { AppConfig } from "../app.config";


@Module({
    imports: [
        UserModule,
        HttpModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService<AppConfig>) => {
                const protocol = configService.getOrThrow("DETECTION_SECURE") ? "https" : "http";
                const host = configService.getOrThrow<string>("DETECTION_HOST");
                const port = configService.getOrThrow<string>("DETECTION_PORT");

                return {
                    baseURL: `${protocol}://${host}:${port}`,
                    timeout: 3000,
                };
            },
        }),
        MongooseModule.forFeature([{ name: UserDetection.name, schema: UserDetectionSchema }]),
    ],
    providers: [DetectionService],
    controllers: [DetectionController],
})
export class DetectionModule {
}
