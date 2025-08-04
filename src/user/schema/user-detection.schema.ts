import * as mongoose from "mongoose";

import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { User } from "./user.schema";

@Schema()
export class UserDetection {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "User" })
    user: User;

    @Prop({ required: true })
    date: Date;

    @Prop({ required: true })
    image: Buffer;

    @Prop({ required: true })
    imageHash: string;

    @Prop({ required: true })
    detectedImage: Buffer;

    @Prop({ required: true })
    detectedImageHash: string;
}

export const UserDetectionSchema = SchemaFactory.createForClass(UserDetection);
