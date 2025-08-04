import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule } from "@nestjs/config";

import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import {
    UserDetection,
    UserDetectionSchema,
} from "./schema/user-detection.schema";
import { User, UserSchema } from "./schema/user.schema";

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: User.name, schema: UserSchema },
            { name: UserDetection.name, schema: UserDetectionSchema },
        ]),
        ConfigModule,
    ],
    providers: [UserService],
    controllers: [UserController],
    exports: [UserService],
})
export class UserModule {}
