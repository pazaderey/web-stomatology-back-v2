import { Test, TestingModule } from "@nestjs/testing";
import { getModelToken } from "@nestjs/mongoose";

import { ArticleService } from "./article.service";
import { Article } from "./schema/article.schema";
import { MockArticleModel } from "./__mocks__/article.model.mock";


describe("ArticleService", () => {
    let service: ArticleService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ArticleService,
                {
                    provide: getModelToken(Article.name),
                    useValue: MockArticleModel
                }
            ],
        }).compile();

        service = module.get<ArticleService>(ArticleService);
    });

    it("should be defined", () => {
        expect(service).toBeDefined();
    });
});
