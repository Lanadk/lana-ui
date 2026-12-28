import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// @mui/x-charts is ESM: each chart is replaced by a record of its props.
type Props = Record<string, unknown> & { children?: React.ReactNode };
const props: Record<string, Props> = {};
const stub = (name: string) =>
    function Stub(p: Props) {
        props[name] = p;
        return <svg data-testid={name}>{p.children}</svg>;
    };
jest.mock("@mui/x-charts/BarChart", () => ({ BarChart: stub("BarChart") }));
jest.mock("@mui/x-charts/LineChart", () => ({ LineChart: stub("LineChart") }));
jest.mock("@mui/x-charts/PieChart", () => ({ PieChart: stub("PieChart") }));
jest.mock("@mui/x-charts/RadarChart", () => ({ RadarChart: stub("RadarChart") }));
jest.mock("@mui/x-charts/ChartsReferenceLine", () => ({
    ChartsReferenceLine: ({ x, label }: { x: string; label: string }) => <text data-testid="reference">{`${x}:${label}`}</text>,
}));
jest.mock("@mui/x-charts/hooks", () => ({
    useRotationAxis: () => ({ scale: (axis: string) => ({ A: 0, B: Math.PI / 2, C: Math.PI, D: -Math.PI / 2 })[axis] ?? 0 }),
    useRadiusAxes: () => ({ radiusAxis: { A: { scale: { range: () => [0, 100] } } } }),
    useDrawingArea: () => ({ left: 0, top: 0, width: 200, height: 200 }),
}));

import { BarChartLib } from "@/molecules/chart/bar-chart/bar-chart-lib";
import { StackedBarChartLib } from "@/molecules/chart/bar-chart/stacked-bar-chart-lib";
import { LineChartLib } from "@/molecules/chart/line-chart/line-chart-lib";
import { DashedLineChartLib } from "@/molecules/chart/line-chart/dashed-line-chart-lib";
import { PieChartLib } from "@/molecules/chart/pie-chart/pie-chart-lib";
import { DonutChartLib } from "@/molecules/chart/pie-chart/donut-chart-lib";
import { RadarChartLib } from "@/molecules/chart/radar-chart/radar-chart-lib";
import { defaultChartColors } from "@/molecules/chart/theme/chart-default-theme";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";

const COLORS: Record<string, string> = { Alpha: "var(--team-alpha)", Beta: "var(--team-beta)" };
const byLabel = (label: string) => COLORS[label];

type Axis = { colorMap?: { values: string[]; colors: string[]; unknownColor: string }; data?: string[]; dataKey?: string };
type Series = { dataKey?: string; label?: string; color?: string; stack?: string; data?: unknown };
const xAxisOf = (chart: string) => (props[chart]!.xAxis as Axis[])[0]!;
// Without the formatters, checked separately.
const series = (chart: string) => (props[chart]!.series as (Series & { valueFormatter?: unknown })[]).map((s): Series => Object.fromEntries(Object.entries(s).filter(([key]) => key !== "valueFormatter")));

beforeEach(() => {
    for (const k of Object.keys(props)) delete props[k];
});

describe("ChartContainerLib (through the charts)", () => {
    it("loading, empty (default or given label), title, subtitle and className", () => {
        const { rerender, container } = render(<BarChartLib data={[]} loading title="Title" subtitle="Subtitle" className="my-class" />);
        expect(screen.getByText("Loading…")).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();
        expect(screen.getByText("Subtitle")).toBeInTheDocument();
        expect(container.firstChild).toHaveClass("chart-lib", "my-class");
        expect(screen.queryByTestId("BarChart")).toBeNull();

        rerender(<BarChartLib data={[]} />);
        expect(screen.getByText("No data")).toBeInTheDocument();

        rerender(<BarChartLib data={[]} emptyLabel="Nothing here" />);
        expect(screen.getByText("Nothing here")).toBeInTheDocument();
    });

    it("labels follow the provider", () => {
        render(
            <LanaUIProvider labels={{ common: { loading: "Please wait", noData: "Nothing" } }}>
                <BarChartLib data={[]} loading />
                <LineChartLib data={[]} />
            </LanaUIProvider>,
        );
        expect(screen.getByText("Please wait")).toBeInTheDocument();
        expect(screen.getByText("Nothing")).toBeInTheDocument();
    });
});

describe("BarChartLib", () => {
    const data = [{ label: "Alpha", value: 3 }, { label: "Gamma", value: 2 }];

    it("one series without colorByLabel: palette, legend shown, series named “Value” or the title", () => {
        const { rerender, container } = render(<BarChartLib data={data} />);
        expect(props.BarChart!.colors).toBe(defaultChartColors);
        expect(xAxisOf("BarChart").colorMap).toBeUndefined();
        // HTML legend outside the fixed-height body, never MUI's (it ate into the x axis).
        expect(props.BarChart!.hideLegend).toBe(true);
        expect(container.querySelector(".chart-legend-lib")).not.toBeNull();
        expect(series("BarChart")).toEqual([{ dataKey: "value", label: "Value" }]);

        rerender(<BarChartLib data={data} title="Headcount" />);
        expect(series("BarChart")).toEqual([{ dataKey: "value", label: "Headcount" }]);
    });

    it("one series with colorByLabel: one color per bar (palette as fallback), no legend", () => {
        const { container } = render(<BarChartLib data={data} colorByLabel={byLabel} />);
        expect(container.querySelector(".chart-legend-lib")).toBeNull();
        expect(xAxisOf("BarChart").colorMap).toEqual({
            type: "ordinal",
            values: ["Alpha", "Gamma"],
            colors: ["var(--team-alpha)", defaultChartColors[1]],
            unknownColor: defaultChartColors[0],
        });
        expect(props.BarChart!.hideLegend).toBe(true);
    });

    it("several series: given color, else the label's, else none (MUI palette)", () => {
        const { container } = render(
            <BarChartLib
                data={[{ label: "2024", a: 1, b: 2, c: 3 }]}
                colorByLabel={byLabel}
                series={[
                    { dataKey: "a", label: "Alpha", color: "red" },
                    { dataKey: "b", label: "Beta" },
                    { dataKey: "c", label: "Other", stack: "s" },
                ]}
            />,
        );
        expect(series("BarChart")).toEqual([
            { dataKey: "a", label: "Alpha", color: "red" },
            { dataKey: "b", label: "Beta", color: "var(--team-beta)" },
            { dataKey: "c", label: "Other", stack: "s" },
        ]);
        expect(xAxisOf("BarChart").colorMap).toBeUndefined();
        expect(props.BarChart!.hideLegend).toBe(true);
        const items = [...container.querySelectorAll(".chart-legend-lib__label")].map((e) => e.textContent);
        expect(items).toEqual(["Alpha", "Beta", "Other"]);
    });
});

describe("StackedBarChartLib", () => {
    it("stacks every series and keeps their color", () => {
        render(
            <StackedBarChartLib
                data={[{ label: "X", yes: 1, no: 2 }]}
                series={[{ dataKey: "yes", label: "Yes", color: "green" }, { dataKey: "no", label: "No" }]}
            />,
        );
        expect(props.BarChart!.colors).toBe(defaultChartColors);
        expect(series("BarChart")).toEqual([
            { dataKey: "yes", label: "Yes", stack: "total", color: "green" },
            { dataKey: "no", label: "No", stack: "total" },
        ]);
    });

    it("empty without rows or without series", () => {
        const { rerender } = render(<StackedBarChartLib data={[]} series={[{ dataKey: "a", label: "A" }]} />);
        expect(screen.getByText("No data")).toBeInTheDocument();
        rerender(<StackedBarChartLib data={[{ label: "X", a: 1 }]} series={[]} emptyLabel="No series" />);
        expect(screen.getByText("No series")).toBeInTheDocument();
    });
});

describe.each([
    ["LineChartLib", LineChartLib],
    ["DashedLineChartLib", DashedLineChartLib],
] as const)("%s", (_name, Chart) => {
    const data = [{ label: "2024-01", value: 1 }, { label: "2024-02", value: 4 }];

    it("one series: values in data, axis in data, given color or palette", () => {
        const { rerender } = render(<Chart data={data} />);
        expect(props.LineChart!.dataset).toBeUndefined();
        expect(props.LineChart!.colors).toBe(defaultChartColors);
        expect(xAxisOf("LineChart").data).toEqual(["2024-01", "2024-02"]);
        expect(series("LineChart")).toEqual([{ data: [1, 4], label: "Value" }]);

        rerender(<Chart data={data} title="Rate" color="var(--team-alpha)" />);
        expect(series("LineChart")).toEqual([{ data: [1, 4], label: "Rate", color: "var(--team-alpha)" }]);
    });

    it("several series: dataset, axis by dataKey, given color then colorByLabel", () => {
        const rows = [{ label: "2024-01", a: 1, b: 2, c: 3 }];
        render(
            <Chart
                data={rows}
                colorByLabel={byLabel}
                series={[
                    { dataKey: "a", label: "Alpha", color: "red" },
                    { dataKey: "b", label: "Beta" },
                    { dataKey: "c", label: "Other" },
                ]}
            />,
        );
        expect(props.LineChart!.dataset).toBe(rows);
        expect(xAxisOf("LineChart").dataKey).toBe("label");
        expect(series("LineChart")).toEqual([
            { dataKey: "a", label: "Alpha", color: "red" },
            { dataKey: "b", label: "Beta", color: "var(--team-beta)" },
            { dataKey: "c", label: "Other" },
        ]);
    });
});

describe("LineChartLib: reference lines", () => {
    it("only the reference lines placed on the axis are drawn", () => {
        render(
            <LineChartLib
                data={[{ label: "2024-01", value: 1 }, { label: "2024-02", value: 2 }]}
                markers={[{ at: "2024-02", label: "New version" }, { at: "2030-01", label: "Off axis" }]}
            />,
        );
        expect(screen.getAllByTestId("reference").map((r) => r.textContent)).toEqual(["2024-02:New version"]);
    });
});

describe.each([
    ["PieChartLib", PieChartLib],
    ["DonutChartLib", DonutChartLib],
] as const)("%s", (_name, Chart) => {
    const data = [
        { id: 1, label: "Alpha", value: 3 },
        { id: 2, label: "Gamma", value: 2, color: "pink" },
        { id: 3, label: "Delta", value: 1 },
    ];

    it("color of each slice: given, else label, else palette; clickable legend", () => {
        render(<Chart data={data} colorByLabel={byLabel} />);
        const parts = (props.PieChart!.series as { data: { label: string; color: string }[] }[])[0]!.data;
        expect(parts.map((p) => p.color)).toEqual(["var(--team-alpha)", "pink", defaultChartColors[2]]);
        expect(props.PieChart!.hideLegend).toBe(true);
        expect(screen.getByText("Alpha")).toBeInTheDocument();
    });

    it("without colorByLabel: the palette in order; showLegend=false removes the legend", () => {
        render(<Chart data={data} showLegend={false} />);
        const parts = (props.PieChart!.series as { data: { color: string }[] }[])[0]!.data;
        expect(parts.map((p) => p.color)).toEqual([defaultChartColors[0], "pink", defaultChartColors[2]]);
        expect(screen.queryByText("Alpha")).toBeNull();
    });

    it("empty", () => {
        render(<Chart data={[]} />);
        expect(screen.getByText("No data")).toBeInTheDocument();
    });
});

describe("numbers on axes and in tooltips", () => {
    type WithFormatter = { valueFormatter: (v: unknown) => string };
    const formatterOf = (chart: string, prop: "series" | "yAxis") => (props[chart]![prop] as WithFormatter[])[0]!.valueFormatter;
    const data = [{ label: "2024-01", value: 8000 }];

    it.each([
        ["BarChartLib", "BarChart", <BarChartLib key="b" data={data} />],
        ["StackedBarChartLib", "BarChart", <StackedBarChartLib key="s" data={data} series={[{ dataKey: "value", label: "A" }]} />],
        ["LineChartLib", "LineChart", <LineChartLib key="l" data={data} />],
        ["DashedLineChartLib", "LineChart", <DashedLineChartLib key="d" data={data} />],
    ])("%s: axis and tooltip in English, missing value left blank", (_name, chart, element) => {
        render(element);
        for (const format of [formatterOf(chart, "yAxis"), formatterOf(chart, "series")]) {
            expect(format(8000).replace(/\s/g, " ")).toBe("8,000");
            expect(format(null)).toBe("");
        }
    });

    it.each([
        ["PieChartLib", PieChartLib],
        ["DonutChartLib", DonutChartLib],
    ] as const)("%s: tooltip in English", (_name, Chart) => {
        render(<Chart data={[{ id: 1, label: "Alpha", value: 8000 }]} />);
        expect(formatterOf("PieChart", "series")({ value: 8000 }).replace(/\s/g, " ")).toBe("8,000");
    });

    it("follow the provider's locale", () => {
        render(
            <LanaUIProvider locale="fr-FR">
                <BarChartLib data={data} />
            </LanaUIProvider>,
        );
        expect(formatterOf("BarChart", "yAxis")(8000).replace(/\s/g, " ")).toBe("8 000");
    });
});

describe("RadarChartLib", () => {
    const axes = ["A", "B", "C", "D"];
    const radarSeries = [
        { id: "a", label: "Alpha", data: [100, 50, 20, 10] },
        { id: "b", label: "Beta", data: [50, 100, 30, 0] },
        { id: "z", label: "Zeta", data: [1, 2, 3, 4], color: "black" },
    ];
    type RadarRow = { id: string; color: string; valueFormatter: (v: number | null) => string };
    const radar = () => props.RadarChart!.series as RadarRow[];

    it("colors: given, else colorByLabel, else palette; plain legend", () => {
        render(<RadarChartLib axes={axes} series={radarSeries} colorByLabel={byLabel} />);
        expect(radar().map((s) => [s.id, s.color])).toEqual([
            ["a", "var(--team-alpha)"],
            ["b", "var(--team-beta)"],
            ["z", "black"],
        ]);
        expect(screen.getByText("Zeta")).toBeInTheDocument();
        expect((props.RadarChart!.radar as { labelFormatter?: unknown }).labelFormatter).toBeUndefined();
    });

    it("values formatted for the locale (provider or prop), with the unit", () => {
        const { rerender } = render(<RadarChartLib axes={axes} series={radarSeries} valueSuffix="%" />);
        expect(radar()[0]!.valueFormatter(12.34)).toBe("12.3 %");
        expect(radar()[0]!.valueFormatter(null)).toBe("—");

        rerender(<RadarChartLib axes={axes} series={radarSeries} locale="de-DE" />);
        expect(radar()[0]!.valueFormatter(1234.56)).toBe("1.234,6");

        rerender(
            <LanaUIProvider locale="fr-FR">
                <RadarChartLib axes={axes} series={radarSeries} />
            </LanaUIProvider>,
        );
        expect(radar()[0]!.valueFormatter(12.34)).toBe("12,3");
    });

    it("fewer than three axes: empty", () => {
        render(<RadarChartLib axes={["A", "B"]} series={radarSeries} />);
        expect(screen.getByText("No data")).toBeInTheDocument();
    });

    it("selection: chips with the default label, toggling a series", () => {
        render(<RadarChartLib axes={axes} series={radarSeries} selectable defaultSelected={["a"]} maxSelected={2} />);
        expect(screen.getByRole("group", { name: "Show" })).toBeInTheDocument();
        expect(radar().map((s) => s.id)).toEqual(["a"]);

        fireEvent.click(screen.getByRole("button", { name: "Beta" }));
        expect(radar().map((s) => s.id)).toEqual(["a", "b"]);
        expect(screen.getByRole("button", { name: "Beta" })).toHaveAttribute("aria-pressed", "true");
    });

    it("colored axes: color of the series with the same label, else colorByLabel, else the axis text", () => {
        render(
            <RadarChartLib
                axes={["Alpha", "Beta", "Zeta", "Unknown"]}
                series={radarSeries}
                colorByLabel={(l) => (l === "Beta" ? "var(--team-beta)" : undefined)}
                coloredAxes
                selectLabel="Pick"
            />,
        );
        const formatter = (props.RadarChart!.radar as { labelFormatter: (n: string, o: { location: string }) => string }).labelFormatter;
        expect(formatter("Alpha", { location: "tick" })).toBe("");
        expect(formatter("Alpha", { location: "tooltip" })).toBe("Alpha");

        const labels = screen.getByTestId("RadarChart").querySelectorAll("text");
        expect([...labels].map((t) => t.textContent)).toEqual(["● Alpha", "● Beta", "● Zeta", "● Unknown"]);
        expect((labels[0] as SVGTextElement).style.fill).toBe(defaultChartColors[0]);
        expect((labels[1] as SVGTextElement).style.fill).toBe("var(--team-beta)");
        expect((labels[2] as SVGTextElement).style.fill).toBe("black");
    });
});
