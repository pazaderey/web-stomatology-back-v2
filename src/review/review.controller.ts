import { Controller, Get, Post } from "@nestjs/common";
import { ReviewService } from "./review.service";
import { ReviewDto } from "./dto/review.dto";
import { Review } from "./schema/review.schema";


@Controller("review")
export class ReviewController {
    constructor(
        private readonly reviewService: ReviewService
    ) {}

    @Post()
    async addReview(review: ReviewDto): Promise<void> {
        await this.reviewService.addReview(review);
    }

    @Get()
    async getReviews(): Promise<Review[]> {
        return this.reviewService.getReviews()
    }
}
