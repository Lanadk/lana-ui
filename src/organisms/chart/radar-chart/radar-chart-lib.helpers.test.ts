import { initialRadarSelection, toggleRadarSelection } from "@/organisms/chart/radar-chart/radar-chart-lib.helpers";

describe("toggleRadarSelection", () => {
    it("adds an unchecked series", () => {
        expect(toggleRadarSelection(["A"], "B", 3)).toEqual(["A", "B"]);
    });

    it("removes a checked series", () => {
        expect(toggleRadarSelection(["A", "B"], "A", 3)).toEqual(["B"]);
    });

    it("always keeps at least one series", () => {
        expect(toggleRadarSelection(["A"], "A", 3)).toEqual(["A"]);
    });

    it("beyond the maximum, the oldest selection gives way", () => {
        expect(toggleRadarSelection(["A", "B", "C"], "D", 3)).toEqual(["B", "C", "D"]);
    });

    it("with a maximum of 1, replaces the displayed series", () => {
        expect(toggleRadarSelection(["A"], "B", 1)).toEqual(["B"]);
    });
});

describe("initialRadarSelection", () => {
    it("keeps the requested ids that exist", () => {
        expect(initialRadarSelection(["A", "B", "C"], ["C", "X"], 3)).toEqual(["C"]);
    });

    it("falls back to the first series without a valid id", () => {
        expect(initialRadarSelection(["A", "B"], ["X"], 3)).toEqual(["A"]);
        expect(initialRadarSelection(["A", "B"], undefined, 3)).toEqual(["A"]);
    });

    it("truncates to the maximum", () => {
        expect(initialRadarSelection(["A", "B", "C"], ["A", "B", "C"], 2)).toEqual(["A", "B"]);
    });

    it("empty without series", () => {
        expect(initialRadarSelection([], ["A"], 3)).toEqual([]);
    });
});
