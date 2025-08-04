import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Review } from "./schema/review.schema";
import { ReviewDto } from "./dto/review.dto";


@Injectable()
export class ReviewService {
    constructor(
        @InjectModel(Review.name) private readonly reviewModel: Model<Review>,
    ) {}

    async getReviews(): Promise<Review[]> {
        return this.reviewModel.find();
    }

    async addReview(review: ReviewDto): Promise<void> {
        await new this.reviewModel(review).save();
    }
}
