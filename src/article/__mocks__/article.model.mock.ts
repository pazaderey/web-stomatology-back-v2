import * as fs from "node:fs";
import * as path from "node:path";

import { Article } from "../schema/article.schema";

export function MockArticleModel(article: Article) {
    Object.assign(this, article);

    this.save = () => {
        const id = crypto.randomUUID();
        const withId = {
            ...article,
            id,
        };
        MockArticleModel.data.push(withId);
        return withId;
    }
}

MockArticleModel.data = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src", "article", "__mocks__", "__mockdata__.json"), "utf8")
) as (Article & { id: string })[];

MockArticleModel.find = async (): Promise<Article[]> => {
    return MockArticleModel.data.map(removeId);
};

MockArticleModel.findById = async (id: string): Promise<Article | null> => {
    const found = MockArticleModel.data.findIndex((article) => article.id === id);
    if(found === -1) {
        return null;
    }

    return {
        ...removeId(MockArticleModel.data[found]),
        save: function() {
            MockArticleModel.data[found] = this;
        },
    }
};

MockArticleModel.deleteOne = async (opts: { _id: string }): Promise<void> => {
    const foundIndex = MockArticleModel.data.findIndex((article) => article.id === opts._id);
    if(foundIndex !== -1) {
        MockArticleModel.data.splice(foundIndex, 1);
    }
};

const removeId = (obj: any) => {
    const copy = structuredClone(obj);
    Reflect.deleteProperty(copy, "id");
    return copy;
}
