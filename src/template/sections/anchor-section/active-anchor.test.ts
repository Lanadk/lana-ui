import { activeAnchor } from "@/template/sections/anchor-section/active-anchor";

const positions = (...tops: number[]) => tops.map((top, i) => ({ id: `s${i + 1}`, top, line: 64 }));

describe("activeAnchor", () => {
    it("picks the last heading that reached the top of the screen", () => {
        expect(activeAnchor(positions(-800, 60, 400), "")).toBe("s2");
    });

    it("does not pick a heading still below, even if visible", () => {
        expect(activeAnchor(positions(64, 182), "")).toBe("s1");
    });

    it("stays on the first one before any is reached", () => {
        expect(activeAnchor(positions(197, 315), "")).toBe("s1");
    });

    it("side by side, keeps the active entry", () => {
        expect(activeAnchor(positions(64, 64), "")).toBe("s1");
        expect(activeAnchor(positions(64, 64), "s2")).toBe("s2");
    });
});
