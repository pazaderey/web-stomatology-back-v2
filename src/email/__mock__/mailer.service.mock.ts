import {writeFile} from "node:fs/promises"
import {join} from "node:path";

import { ISendMailOptions } from "@nestjs-modules/mailer";

export class MockMailerService {
    private static readonly MAIL_DIR = "./mail"

    public sendMail(obj: ISendMailOptions): Promise<void> {
        return writeFile(join(MockMailerService.MAIL_DIR, `${obj.subject}_${Date.now()}.json`), JSON.stringify(obj));
    }
}