import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema()
export class Review {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    job: string;

    @Prop({ required: true })
    text: string;
}

export const ReviewSchema = SchemaFactory.createForClass(Review);
