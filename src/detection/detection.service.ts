import { createHash } from "node:crypto";
import { constants } from "node:http2";

import { Injectable } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { firstValueFrom } from "rxjs";

import { UserService } from "../user/user.service";
import { UserDetection } from "../user/schema/user-detection.schema";
import { User } from "../user/schema/user.schema";


@Injectable()
export class DetectionService {
    constructor(
        private readonly httpService: HttpService,
        private readonly userService: UserService,
        @InjectModel(UserDetection.name)
        private readonly userDetectionModel: Model<UserDetection>,
    ) {}

    async getReport(file: Express.Multer.File, login?: string): Promise<Buffer> {
        let user: User | null = null;
        if(login) {
            user = await this.userService.getByLogin(login);
        }

        const detection = new this.userDetectionModel({
            user,
            date: new Date(),
            image: file.buffer,
            imageHash: createHash("SHA256").update(file.buffer).digest("hex"),
        });

        const fileBytes = new Uint8Array(file.buffer);
        const responseImage = await firstValueFrom(
            this.httpService.post<ArrayBuffer>("/detect-service", fileBytes, {
                headers: { [constants.HTTP2_HEADER_CONTENT_TYPE]: "image/png" }
            })
        );

        if(responseImage.status !== constants.HTTP_STATUS_OK) {
            await detection.save();
            // TODO fix
            throw -1;
        }

        const nodeBuffer = Buffer.from(responseImage.data);
        detection.detectedImage = nodeBuffer;
        detection.detectedImageHash = createHash("SHA256").update(nodeBuffer).digest("hex") ;
        await detection.save();

        return nodeBuffer;
    }
}
