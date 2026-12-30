import { decodeHash } from "@/_core/utils/decode-hash";

it("decodeHash: decodes accents, and reads a malformed hash as is", () => {
    expect(decodeHash("#activit%C3%A9")).toBe("activité");
    expect(decodeHash("#%")).toBe("%");
    expect(decodeHash("")).toBe("");
});
