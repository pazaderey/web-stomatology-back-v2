import { Module } from "@nestjs/common";
import { AuthModule } from "./auth";
import { UserModule } from './user/user.module';

@Module({
    imports: [AuthModule, UserModule],
})
export class AppModule {}
