import { Injectable, NotFoundException, Logger } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Article } from "./schema/article.schema";
import { ArticleDto } from "./dto/article.dto";


@Injectable()
export class ArticleService {

    private readonly logger = new Logger(ArticleService.name);

    /**
     *
     * @param articleModel
     */
    constructor(
        @InjectModel(Article.name) private readonly articleModel: Model<Article>,
    ) {}

    /**
     *
     */
    async getArticles(): Promise<Article[]> {
        this.logger.debug("ArticleService.getArticles()");
        return this.articleModel.find();
    }

    /**
     *
     * @param id
     */
    async getArticleById(id: string): Promise<Article | null> {
        this.logger.debug("ArticleService.getArticleById with id: " + id);
        return this.articleModel.findById(id);
    }

    /**
     *
     * @param article
     */
    async addArticle(article: ArticleDto): Promise<string> {
        this.logger.debug("ArticleService.addArticle with article: " + JSON.stringify(article));
        const newArticle = new this.articleModel({
            ...article,
            date: new Date(article.date),
        });

        const saved = await newArticle.save();
        return saved.id;
    }

    /**
     *
     * @param id
     */
    async removeArticle(id: string): Promise<void> {
        this.logger.debug("ArticleService.removeArticle with id: " + id);
        await this.articleModel.deleteOne({ _id: id });
    }

    /**
     *
     * @param article
     * @param id
     */
    async updateArticle(article: Partial<ArticleDto>, id: string): Promise<void> {
        this.logger.debug("ArticleService.updateArticle with article: " + JSON.stringify(article));
        const existingArticle = await this.articleModel.findById(id);
        if(!existingArticle) {
            throw new NotFoundException("Article with id not found: " + id);
        }

        if (article.authors) {
            existingArticle.authors = article.authors;
        }
        if (article.title) {
            existingArticle.title = article.title;
        }
        if (article.date) {
            existingArticle.date = new Date(article.date);
        }
        if (article.link) {
            existingArticle.link = article.link;
        }

        await existingArticle.save();
    }
}
