import * as crypto from "node:crypto";

import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as bcrypt from "bcrypt";

import { User } from "./schema/user.schema";
import { UserDetection } from "./schema/user-detection.schema";
import { AppConfig } from "../app.config";

@Injectable()
export class UserService implements OnModuleInit {
    private readonly logger = new Logger(UserService.name);

    constructor(
        @InjectModel(User.name) private readonly userModel: Model<User>,
        @InjectModel(UserDetection.name)
        private readonly userDetectionModel: Model<UserDetection>,
        private readonly configService: ConfigService<AppConfig>,
    ) {}

    public async onModuleInit(): Promise<void> {
        const adminLogin = this.configService.getOrThrow<string>("ADMIN_LOGIN");
        const adminPassword =
            this.configService.getOrThrow<string>("ADMIN_PASSWORD");

        await this.create(adminLogin, adminPassword);
    }

    public async getCount(login: string): Promise<number> {
        this.logger.debug("UserService.getCount() with login: " + login);
        const loginRegexp = new RegExp(`^${login}`);
        const found = await this.userModel.find({ login: loginRegexp });
        return found.length;
    }

    public async getByLogin(login: string): Promise<User | null> {
        this.logger.debug("UserService.getByLogin() with login: " + login);
        return this.userModel.findOne({ login }).exec();
    }

    public async getByEmail(email: string): Promise<User | null> {
        this.logger.debug("UserService.getByEmail() with email: " + email);
        return this.userModel.findOne({ email }).exec();
    }

    public async create(
        login: string,
        password: string | undefined,
    ): Promise<string | null> {
        this.logger.debug("UserService.create() with login: " + login);
        const existingUser = await this.getByLogin(login);
        if (existingUser) {
            return null;
        }

        const passwords = await this.generatePassword(password);
        const user: User = {
            name: "",
            sex: "m",
            email: "",
            phone: "",
            login,
            password: passwords[1],
        };

        const newUser = new this.userModel(user);
        await newUser.save();

        return passwords[0];
    }

    public async deleteUser(login: string): Promise<void> {
        this.logger.debug("UserService.deleteUser() with login: " + login);
        await this.userModel.deleteOne({ login });
    }

    public async verifyPassword(
        password: string,
        hashedPassword: string,
    ): Promise<boolean> {
        return bcrypt.compare(password, hashedPassword);
    }

    private async generatePassword(
        password?: string,
    ): Promise<[raw: string, hashed: string]> {
        if (!password) {
            password = crypto.randomBytes(16).toString("hex");
        }

        const salt = await bcrypt.genSalt();
        const hashed = await bcrypt.hash(password, salt);
        return [password, hashed];
    }

    private async getUserDetections(user: User): Promise<Array<UserDetection>> {
        return await this.userDetectionModel.find({ user }).exec();
    }
}
