import { NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { getModelToken } from "@nestjs/mongoose";

import { ArticleService } from "./article.service";
import { Article } from "./schema/article.schema";
import * as MockArticleModelModule from "./__mocks__/article.model.mock";
import { ArticleDto } from "./dto/article.dto";


const MockArticleModel = MockArticleModelModule.MockArticleModel;


describe("ArticleService", () => {
    let service: ArticleService;

    const mockArticleDto: ArticleDto = {
        title: "Test Article",
        authors: "Author 1, Author 2",
        date: "2023-01-01",
        link: "https://example.com",
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ArticleService,
                {
                    provide: getModelToken(Article.name),
                    useValue: MockArticleModel,
                },
            ],
        }).compile();

        service = module.get<ArticleService>(ArticleService);
    });

    it("should be defined", () => {
        expect(service).toBeDefined();
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("getArticles", () => {
        it("should return an array of articles", async () => {
            jest.spyOn(MockArticleModel, "find");

            const result = await service.getArticles();
            expect(MockArticleModel.find).toHaveBeenCalledTimes(1);
            expect(result.length).toBe(6);
        });
    });

    describe("getArticleById", () => {
        it("should return a single article", async () => {
            jest.spyOn(MockArticleModel, "findById");
            const mockArticleId = "1";

            const result = await service.getArticleById(mockArticleId);
            expect(result).toEqual({
                "date": "13.07.2022",
                "title": "Автоматическая AI-сегментация анатомических структур челюстно-лицевой области посредством КЛКТ снимка для исследования верхнего отдела дыхательных путей у пациентов с синдромом обструктивного апноэ сна (AI-based automatic segmentation of craniomaxillofacial anatomy from CBCT scans for automatic detection of pharyngeal airway evaluations in OSA patients)",
                "authors": "K. Орхан (K. Orhan), М. Шамшиев (М. Shamshiev), М. Ежов (M.Ezhov), А. Плаксиг (A. Plaksin), А.Курбанова (A. Kurbanova), Г. Юнсал (G.Ünsal), М.Гусарев (M.Gusarev), М. Голицына (M.Golitsyna), С. Аксой (S.Aksoy), М.Мисирли (M. Misirli), Ф. Расмуссен (F. Rasmussen), Е. Шумилов (E. Shumilov), А. Сандерс (A.Sanders)",
                "link": "https://www.nature.com/articles/s41598-022-15920-1",
            });
            expect(MockArticleModel.findById).toHaveBeenCalledWith(mockArticleId);
        });

        it("should return null if article not found", async () => {
            jest.spyOn(MockArticleModel, "findById");

            const result = await service.getArticleById("nonexistent-id");
            expect(result).toBeNull();
        });
    });

    describe("addArticle", () => {
        it("should insert a new article", async () => {
            const newArticle = {
                ...mockArticleDto,
                date: new Date(mockArticleDto.date),
            };

            const resultId = await service.addArticle(mockArticleDto);
            const result = await service.getArticleById(resultId);
            expect(result).toEqual(newArticle);
        });
    });

    describe("removeArticle", () => {
        it("should delete an article", async () => {
            jest.spyOn(MockArticleModel, "deleteOne");

            const mockArticleId = "3";

            const beforeRemove = [...await service.getArticles()];
            await service.removeArticle(mockArticleId);
            const afterRemove = [...await service.getArticles()];

            expect(MockArticleModel.deleteOne).toHaveBeenCalledWith({ _id: mockArticleId });
            expect(beforeRemove.length).not.toEqual(afterRemove.length);
            expect(afterRemove.some((a) => a["id"] === mockArticleId)).toBeFalsy();
        });

        it("should not throw if article doesnt exist", async () => {
            jest.spyOn(MockArticleModel, "deleteOne").mockResolvedValueOnce({ deletedCount: 0 } as any);

            await expect(service.removeArticle("nonexistent-id")).resolves.not.toThrow();
        });
    });

    describe("updateArticle", () => {
        it("should update an existing article", async () => {
            const updateDto = { title: "Updated Title" };
            const mockArticleId = "5";

            const oldArticle = await service.getArticleById(mockArticleId);
            await service.updateArticle(updateDto, mockArticleId);
            const newArticle = await service.getArticleById(mockArticleId);

            expect(MockArticleModel.findById).toHaveBeenCalledWith(mockArticleId);
            expect(oldArticle).not.toEqual(newArticle);
        });

        it("should throw NotFoundException if article not found", async () => {
            await expect(service.updateArticle({}, "nonexistent-id")).rejects.toThrow(
                NotFoundException,
            );
        });

        it("should update only provided fields", async () => {
            const updateDto = { title: "Updated Title" };

            jest.spyOn(MockArticleModel, "findById");

            const mockArticleId = "2";

            const resultBefore = { ...await service.getArticleById(mockArticleId) };
            await service.updateArticle(updateDto, mockArticleId);
            const resultAfter = { ...await service.getArticleById(mockArticleId) };

            expect(resultBefore.title).not.toEqual(resultAfter.title);
            expect(resultAfter.title).toEqual(updateDto.title);
            expect(resultBefore.authors).toEqual(resultAfter.authors);
            expect(MockArticleModel.findById).toHaveBeenCalledTimes(3);
        });
    });
});
