import {
    ArgumentMetadata,
    BadRequestException,
    Injectable,
    PipeTransform,
} from "@nestjs/common";

@Injectable()
export class NonNullQueryPipe implements PipeTransform {
    public constructor(private readonly name: string) {}

    transform(value: any, metadata: ArgumentMetadata) {
        if (
            metadata.type === "query" &&
            metadata.data !== undefined &&
            value === null
        ) {
            throw new BadRequestException(
                `${this.name} query parameter not provided!`,
            );
        }

        return value;
    }
}
