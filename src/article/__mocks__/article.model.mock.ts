import * as fs from "node:fs";
import * as path from "node:path";

import { Article } from "../schema/article.schema";

export function MockArticleModel(article: Article) {
    Object.assign(this, article);

    this.save = () => {
        const id = crypto.randomUUID();
        MockArticleModel.data.push({
            ...article,
            id,
        });
    }
}

MockArticleModel.data = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src", "article", "__mocks__", "__mockdata__.json"), "utf8")
) as (Article & { id: string })[];

MockArticleModel.find = async (): Promise<Article[]> => {
    return MockArticleModel.data;
};

MockArticleModel.findById = async (id: string): Promise<Article | null> => {
    return MockArticleModel.data.find((article) => article.id === id) || null;
};

MockArticleModel.deleteOne = async (opts: { _id: string }): Promise<void> => {
    const foundIndex = MockArticleModel.data.findIndex((article) => article.id === opts._id);
    if(foundIndex !== -1) {
        MockArticleModel.data.splice(foundIndex, 1);
    }
};
