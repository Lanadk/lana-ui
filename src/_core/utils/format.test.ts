import { formatDay, formatNumber, getInitials } from "./format";

describe("formatNumber", () => {
    it("formats in en-US by default", () => {
        expect(formatNumber(1234.5, { max: 1 })).toBe("1,234.5");
    });

    it("follows the requested locale", () => {
        expect(formatNumber(1234.5, { max: 1, locale: "fr-FR" })).toBe("1 234,5");
    });
});

describe("formatDay", () => {
    it("formats an ISO day without shifting with the time zone", () => {
        expect(formatDay("2024-07-18T00:00:00.000Z")).toBe("7/18/2024");
    });

    it("follows the requested locale", () => {
        expect(formatDay("2024-07-18", "fr-FR")).toBe("18/07/2024");
    });
});

describe("getInitials", () => {
    it("takes the first and last words", () => {
        expect(getInitials("Zoé Martin-Dubois")).toBe("ZM");
    });

    it("takes two letters of a single-word name", () => {
        expect(getInitials("lana")).toBe("LA");
    });

    it("returns an empty string for an empty name", () => {
        expect(getInitials("   ")).toBe("");
    });
});
