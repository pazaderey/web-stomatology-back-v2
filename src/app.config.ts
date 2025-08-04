export interface AppConfig {
    SECRET_TOKEN: string;

    ADMIN_LOGIN: string;
    ADMIN_PASSWORD: string;
    ADMIN_TOKEN: string;

    PORT: string;

    EMAIL_USER: string;
    CLIENT_ID: string;
    CLIENT_SECRET: string;
    REDIRECT_URI: string;
    REFRESH_TOKEN: string;

    DB_HOST: string;
    DB_PORT: string;

    DETECTION_SECURE: string;
    DETECTION_HOST: string;
    DETECTION_PORT: string;

    MODE: "debug" | "prod";
}
