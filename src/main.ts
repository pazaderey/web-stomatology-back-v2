import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";

import { AuthGuard } from "./auth/auth.guard";
import { AppModule } from "./app.module";
import { AppConfig } from "./app.config";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    const authGuard: AuthGuard = app.get(AuthGuard);
    app.useGlobalGuards(authGuard);

    const configService: ConfigService<AppConfig> = app.get(ConfigService);
    await app.listen(configService.get("PORT") ?? 3000);
}
bootstrap();
