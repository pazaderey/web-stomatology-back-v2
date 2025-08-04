import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    NotFoundException,
    Param,
    Patch,
    Post,
} from "@nestjs/common";
import { ArticleService } from "./article.service";
import { Article } from "./schema/article.schema";
import { ArticleDto } from "./dto/article.dto";
import { Authorization } from "../auth/authorization.decorator";
import { AuthRole } from "../auth/roles.enum";


@Controller("article")
export class ArticleController {
    constructor(private readonly articleService: ArticleService) {
    }

    @Get()
    async getAll(): Promise<Article[]> {
        return this.articleService.getArticles();
    }

    @Get(":id")
    async getOne(@Param("id") id: string): Promise<Article> {
        const article = await this.articleService.getArticleById(id);
        if(!article) {
            throw new NotFoundException("Article with id not found: " + id);
        }

        return article;
    }

    @Authorization(AuthRole.ADMIN)
    @Post()
    async addOne(@Body() article: ArticleDto): Promise<string> {
        return this.articleService.addArticle(article);
    }

    @Post("all")
    async addMany(@Body() articles: ArticleDto[]): Promise<string[]> {
        return Promise.all(articles.map((a) => {
            return this.articleService.addArticle(a);
        }));
    }

    @Authorization(AuthRole.ADMIN)
    @Delete(":id")
    async deleteOnd(@Param("id") id: string): Promise<void> {
        return this.articleService.removeArticle(id);
    }

    @Authorization(AuthRole.ADMIN)
    @HttpCode(HttpStatus.NO_CONTENT)
    @Patch(":id")
    async updateOne(@Param("id") id: string, @Body() article: Partial<ArticleDto>): Promise<void> {
        return this.articleService.updateArticle(article, id);
    }
}
