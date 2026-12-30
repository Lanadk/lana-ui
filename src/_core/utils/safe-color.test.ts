import { safeColor } from "@/_core/utils/safe-color";

describe("safeColor", () => {
    it.each([
        "red",
        "currentColor",
        "#4f46e5",
        "#4f46e580",
        "rgb(12, 34, 56)",
        "rgb(12 34 56 / 50%)",
        "hsl(210deg 40% 50%)",
        "oklch(0.7 0.1 -120)",
        "var(--lana-chart-1)",
        "var(--équipe, #fff)",
        "VAR(--lana-chart-1)",
        "color-mix(in srgb, var(--lana-chart-1) 40%, transparent)",
        "rgb(from var(--lana-accent) r g calc((b + 10) * 2))",
    ])("keeps %s", (color) => {
        expect(safeColor(color)).toBe(color);
    });

    it.each([
        "red;position:fixed",
        "red}body{display:none",
        "url(https://hostname.domain/a)",
        "url(//hostname.domain/a)",
        "URL(//hostname.domain/a)",
        "var(--unknown, url(//hostname.domain/a))",
        "image-set(url(//hostname.domain/a) 1x)",
        "u\\72l(//hostname.domain/a)",
        "red\" onmouseover=\"x",
        "",
    ])("rejects %j", (color) => {
        expect(safeColor(color)).toBeUndefined();
    });

    it("rejects what is not a string, whatever the type says", () => {
        expect(safeColor(undefined)).toBeUndefined();
        expect(safeColor(null)).toBeUndefined();
        expect(safeColor(["red;position:fixed"] as unknown as string)).toBeUndefined();
    });
});
