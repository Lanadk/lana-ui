import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// @mui/x-charts is ESM: the drawing is replaced by each series' point count;
// like the real one, it rejects an empty series ("Unexpected numItems value: 0").
jest.mock("@mui/x-charts/ScatterChart", () => ({
    ScatterChart: ({ series, children }: { series: { id: string; data: unknown[] }[]; children?: React.ReactNode }) => {
        if (series.some((s) => s.data.length === 0)) throw new Error("Unexpected numItems value: 0.");
        return <ul>{series.map((s) => <li key={s.id} data-testid="series">{`${s.id}:${s.data.length}`}</li>)}{children}</ul>;
    },
}));
jest.mock("@mui/x-charts/ChartsReferenceLine", () => ({ ChartsReferenceLine: ({ label }: { label: string }) => <li data-testid="reference">{label}</li> }));

import { ScatterChartLib } from "@/organisms/chart/scatter-chart/scatter-chart-lib";
import { mockMatchMedia } from "@/_core/hooks/match-media.mock";

const point = (id: string) => ({ id, x: 1, y: 1 });
const BY_RULE = [
    { id: "kept", label: "Kept", color: "red", data: [point("a"), point("b")] },
    { id: "none", label: "None", color: "green", data: [point("c")] },
];
const BY_CATEGORY = [
    { id: "cat-alpha", label: "Alpha", color: "blue", data: [point("a"), point("c")] },
    { id: "cat-beta", label: "Beta", color: "gold", data: [point("b")] },
];

const series = () => screen.getAllByTestId("series").map((li) => li.textContent);

describe("ScatterChartLib", () => {
    beforeEach(() => { mockMatchMedia(1280); });

    it("reference lines: short label on phones only", () => {
        const lines = [{ x: 50, label: "½: penalty doubled", shortLabel: "½" }, { x: 66, label: "Threshold without a short label" }];
        const { unmount } = render(<ScatterChartLib series={BY_RULE} referenceLines={lines} />);
        expect(screen.getAllByTestId("reference").map((e) => e.textContent)).toEqual(["½: penalty doubled", "Threshold without a short label"]);
        unmount();

        mockMatchMedia(390);
        render(<ScatterChartLib series={BY_RULE} referenceLines={lines} />);
        expect(screen.getAllByTestId("reference").map((e) => e.textContent)).toEqual(["½", "Threshold without a short label"]);
    });

    it("clicking a legend item: only that series keeps its points; “Show all” restores them", () => {
        render(<ScatterChartLib series={BY_RULE} />);

        fireEvent.click(screen.getByRole("button", { name: "None" }));
        expect(series()).toEqual(["none:1"]);

        fireEvent.click(screen.getByRole("button", { name: "Kept" }));
        expect(series()).toEqual(["kept:2", "none:1"]);

        fireEvent.click(screen.getByRole("button", { name: "Show all" }));
        expect(series()).toEqual(["kept:2", "none:1"]);
        expect(screen.queryByRole("button", { name: "Show all" })).toBeNull();
    });

    it("series without points: not drawn, but kept in the legend", () => {
        render(<ScatterChartLib series={[...BY_RULE, { id: "empty", label: "Empty", data: [] }]} />);
        expect(series()).toEqual(["kept:2", "none:1"]);
        expect(screen.getByRole("button", { name: "Empty" })).toBeInTheDocument();
    });

    it("colorings: pick “Category”, then one or more categories", () => {
        render(
            <ScatterChartLib
                series={BY_RULE}
                colorings={[{ id: "rule", label: "Kept", series: BY_RULE }, { id: "category", label: "Category", series: BY_CATEGORY }]}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Category", pressed: false }));
        expect(series()).toEqual(["cat-alpha:2", "cat-beta:1"]);

        fireEvent.click(screen.getByRole("button", { name: "Beta" }));
        expect(series()).toEqual(["cat-beta:1"]);
        fireEvent.click(screen.getByRole("button", { name: "Alpha" }));
        expect(series()).toEqual(["cat-alpha:2", "cat-beta:1"]);
        expect(screen.getByRole("button", { name: "Alpha" })).toHaveAttribute("aria-pressed", "true");
    });
});
