import { Module } from "@nestjs/common";
import { getModelToken, MongooseModule } from "@nestjs/mongoose";

import { ArticleController } from "./article.controller";
import { ArticleService } from "./article.service";
import { Article, ArticleSchema } from "./schema/article.schema";
import { MockArticleModel } from "./__mocks__/article.model.mock";


@Module({
    imports: [MongooseModule.forFeature([{ name: Article.name, schema: ArticleSchema }])],
    controllers: [ArticleController],
    providers: [
        ArticleService,
        {
            provide: getModelToken(Article.name),
            useValue: MockArticleModel
        }
    ],
})
export class ArticleModule {
}
