import { Injectable, NotFoundException } from "@nestjs/common";
import { Model } from "mongoose";
import { Article } from "./schema/article.schema";
import { InjectModel } from "@nestjs/mongoose";
import { ArticleDto } from "./dto/article.dto";


@Injectable()
export class ArticleService {
    constructor(
        @InjectModel(Article.name) private readonly articleModel: Model<Article>,
    ) {}

    async getArticles(): Promise<Article[]> {
        return this.articleModel.find();
    }

    async getArticleById(id: string): Promise<Article | null> {
        return this.articleModel.findById(id);
    }

    async addArticle(article: ArticleDto): Promise<string> {
        const newArticle = new this.articleModel({
            ...article,
            date: new Date(article.date),
        });

        const saved = await newArticle.save();
        return saved.id;
    }

    async removeArticle(id: string): Promise<void> {
        await this.articleModel.deleteOne({ _id: id });
    }

    async updateArticle(article: Partial<ArticleDto>, id: string): Promise<void> {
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
