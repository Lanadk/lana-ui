import { withLabelColors } from "@/molecules/chart/theme/chart-colors";

const PALETTE = ["p0", "p1"];

describe("withLabelColors", () => {
    it("item color, then colorByLabel, then the palette (cyclic, by position)", () => {
        const colorByLabel = (label: string) => (label === "B" ? "fromLabel" : undefined);
        const items = [{ label: "A", color: "explicit" }, { label: "B", color: "explicit" }, { label: "B" }, { label: "C" }];

        expect(withLabelColors(items, colorByLabel, PALETTE).map((i) => i.color)).toEqual(["explicit", "explicit", "fromLabel", "p1"]);
    });

    it("without colorByLabel: the palette in order", () => {
        const items = [{ label: "A" }, { label: "B" }, { label: "C" }];
        expect(withLabelColors(items, undefined, PALETTE).map((i) => i.color)).toEqual(["p0", "p1", "p0"]);
    });
});
