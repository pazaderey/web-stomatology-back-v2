import {
    Controller,
    InternalServerErrorException,
    Post,
    Req,
    StreamableFile,
    UploadedFile,
    UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { DetectionService } from "./detection.service";


@Controller("detection")
export class DetectionController {

    constructor(private readonly detectionService: DetectionService) {
    }

    @Post()
    @UseInterceptors(FileInterceptor("detect-image"))
    async detect(@UploadedFile() file: Express.Multer.File, @Req() req: Express.Request): Promise<StreamableFile> {
        try {
            const login: string | undefined = req["username"];
            const report = await this.detectionService.getReport(file, login);
            return new StreamableFile(report, { type: "image/png" });
        } catch (e) {
            throw new InternalServerErrorException(e);
        }
    }
}
