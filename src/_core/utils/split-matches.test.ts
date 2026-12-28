import { splitMatches } from "@/_core/utils/split-matches";

const highlighted = (text: string, query: string) => splitMatches(text, query).filter((p) => p.match).map((p) => p.text);

describe("splitMatches", () => {
    it("ignores case, accents and curly apostrophes, and returns the original text", () => {
        const text = "L’Économie va mal, l'économie repart.";

        expect(highlighted(text, "l'economie")).toEqual(["L’Économie", "l'économie"]);
        expect(splitMatches(text, "economie").map((p) => p.text).join("")).toBe(text);
    });

    it("without a query or a match: the whole text", () => {
        expect(splitMatches("Bonjour", "  ")).toEqual([{ text: "Bonjour", match: false }]);
        expect(splitMatches("Bonjour", "soir")).toEqual([{ text: "Bonjour", match: false }]);
    });
});
