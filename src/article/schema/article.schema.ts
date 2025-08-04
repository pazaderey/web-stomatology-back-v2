import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema()
export class Article {
    @Prop({ required: true })
    date: Date;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    authors: string;

    @Prop({ required: true })
    link: string;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
