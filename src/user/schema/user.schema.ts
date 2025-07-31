import { Schema, Prop, SchemaFactory } from "@nestjs/mongoose";


@Schema()
export class User {
    @Prop()
    name: string;

    @Prop()
    sex: string;

    @Prop({ enum: ["m", "f"] })
    email: string;

    @Prop()
    phone: string;

    @Prop({ required: true })
    login: string;

    @Prop({ required: true })
    password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
