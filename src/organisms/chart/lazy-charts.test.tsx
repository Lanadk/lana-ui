import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// Chart mocked (@mui/x-charts is ESM): what is tested here is the on-demand loading.
jest.mock("@/organisms/chart/bar-chart/bar-chart-lib", () => ({
    BarChartLib: ({ title }: { title?: string }) => <p>Chart {title}</p>,
}));

import { LazyBarChartLib } from "@/organisms/chart/lazy-charts";

describe("lazy-charts", () => {
    it("shows the loading frame, then the chart once its code is loaded", async () => {
        render(<LazyBarChartLib title="Headcount" data={[]} />);

        expect(screen.getByRole("heading", { name: "Headcount" })).toBeInTheDocument();
        expect(screen.getByText("Loading…")).toBeInTheDocument();

        expect(await screen.findByText("Chart Headcount")).toBeInTheDocument();
    });

    it("preload loads the chart code without rendering it", async () => {
        await expect(LazyBarChartLib.preload()).resolves.toBeDefined();
    });
});
