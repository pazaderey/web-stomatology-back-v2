import { NonNullQueryPipe } from "./non-null-query.pipe";


describe("NullQueryPipe", () => {
    it("should be defined", () => {
        expect(new NonNullQueryPipe("any")).toBeDefined();
    });
});
