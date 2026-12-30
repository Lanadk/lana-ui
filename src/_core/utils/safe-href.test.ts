import { safeHref } from "@/_core/utils/safe-href";

describe("safeHref", () => {
    it.each(["https://hostname.domain/a?b=c:d#e", "//hostname.domain/a", "/a", "a/b", "?page=a", "#a", "", "mailto:a@hostname.domain", "tel:+33123456789", "myapp://open", "/javascript:a"])("keeps %j", (href) => {
        expect(safeHref(href)).toBe(href);
    });

    it.each(["javascript:alert(1)", "JavaScript:alert(1)", " javascript:alert(1)", "java\nscript:alert(1)", "\u0001javascript:alert(1)", "data:text/html,a", "vbscript:a"])("rejects %j", (href) => {
        expect(safeHref(href)).toBeUndefined();
    });

    it("rejects what is not a string, whatever the type says", () => {
        expect(safeHref(null)).toBeUndefined();
        expect(safeHref(["javascript:alert(1)"] as unknown as string)).toBeUndefined();
    });
});
