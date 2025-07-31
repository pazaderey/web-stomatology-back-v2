import { Module } from "@nestjs/common";
import { AuthModule } from "./auth";
import { UserModule } from './user/user.module';
import { NonNullQueryPipe } from "./pipes";

@Module({
    imports: [AuthModule, UserModule],
    providers: [NonNullQueryPipe]
})
export class AppModule {}
