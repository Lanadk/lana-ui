import { BarChartLib } from "@/organisms/chart/bar-chart/bar-chart-lib";
import { PieChartLib } from "@/organisms/chart/pie-chart/pie-chart-lib";
import { LineChartLib } from "@/organisms/chart/line-chart/line-chart-lib";
import { StackedBarChartLib } from "@/organisms/chart/bar-chart/stacked-bar-chart-lib";
import { ScatterChartLib } from "@/organisms/chart/scatter-chart/scatter-chart-lib";
import { DashedLineChartLib } from "@/organisms/chart/line-chart/dashed-line-chart-lib";
import { DonutChartLib } from "@/organisms/chart/pie-chart/donut-chart-lib";
import { RadarChartLib } from "@/organisms/chart/radar-chart/radar-chart-lib";
import { ChartLoadingFrameLib, LazyBarChartLib } from "@/organisms/chart/lazy-charts";
import type { ChartColorByLabel } from "@/organisms/chart/theme/chart-colors";

/** Fixed color per category: a region keeps its color from one chart to another, whatever the data order. */
const REGION_COLORS: Record<string, string> = {
    North: "var(--lana-chart-1)",
    South: "var(--lana-chart-2)",
    East: "var(--lana-chart-3)",
    West: "var(--lana-chart-4)",
    Center: "var(--lana-chart-5)",
    Overseas: "var(--lana-chart-6)",
};

const regionColor: ChartColorByLabel = (label) => REGION_COLORS[label];

const CODE_REGION_COLOR = `// Fixed color per label; an unknown label falls back to the palette (--chart-1…8).
const REGION_COLORS: Record<string, string> = {
  North: "var(--lana-chart-1)",
  South: "var(--lana-chart-2)",
  East: "var(--lana-chart-3)",
  West: "var(--lana-chart-4)",
};
const regionColor: ChartColorByLabel = (label) => REGION_COLORS[label];`;

const CODE_LAZY_CHART = `// Same API as BarChartLib; the @mui/x-charts code is only downloaded on first render.
// A frame of the same height holds the space meanwhile. Exists for every chart (LazyLineChartLib…).
import { LazyBarChartLib } from "lana-ui/charts";

LazyBarChartLib.preload(); // optional: starts the download earlier

<LazyBarChartLib title="Sales per month" data={monthlySales} />`;

const CODE_CHART_LOADING_FRAME = `// Chart waiting for its data, without loading @mui/x-charts.
<ChartLoadingFrameLib title="Sales per month" subtitle="Waiting for data" />`;

const CODE_BAR_CHART_DEFAULT = `const monthlySales = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 18 },
  { label: "Mar", value: 21 },
  { label: "Apr", value: 17 },
];

<BarChartLib
  title="Monthly sales"
  subtitle="Single series, default palette"
  data={monthlySales}
/>`;

const CODE_BAR_CHART_COLOR_BY_LABEL = `${CODE_REGION_COLOR}

const salesByRegion = [
  { label: "North", value: 72 },
  { label: "South", value: 88 },
  { label: "East", value: 96 },
  { label: "West", value: 41 },
];

// Single series + colorByLabel: one color per bar, no legend.
<BarChartLib
  title="Sales by region"
  subtitle="One color per category"
  colorByLabel={regionColor}
  data={salesByRegion}
/>`;

const CODE_BAR_CHART_MULTI_DEFAULT = `const monthlyComparison = [
  { label: "Jan", online: 12, store: 18 },
  { label: "Feb", online: 15, store: 16 },
  { label: "Mar", online: 19, store: 14 },
];

<BarChartLib
  title="Monthly comparison"
  subtitle="Multi-series, default palette"
  data={monthlyComparison}
  series={[
    { dataKey: "online", label: "Online" },
    { dataKey: "store", label: "In store" },
  ]}
/>`;

const CODE_BAR_CHART_MULTI_COLOR_BY_LABEL = `const monthlyByRegion = [
  { label: "Jan", north:12, south:18, east:9 },
  { label: "Feb", north:15, south:16, east:11 },
  { label: "Mar", north:19, south:14, east:13 },
];

// Multi-series: colorByLabel receives each series' label.
<BarChartLib
  title="Monthly sales by region"
  subtitle="One color per series"
  colorByLabel={regionColor}
  data={monthlyByRegion}
  series={[
    { dataKey: "north", label: "North" },
    { dataKey: "south", label: "South" },
    { dataKey: "east", label: "East" },
  ]}
/>`;

const CODE_PIE_CHART_DEFAULT = `const channelData = [
  { label: "Online", value: 421 },
  { label: "In store", value: 156 },
  { label: "By phone", value: 23 },
];

<PieChartLib
  title="Sales channels"
  subtitle="Default palette"
  data={channelData}
/>`;

const CODE_PIE_CHART_COLOR_BY_LABEL = `<PieChartLib
  title="Breakdown"
  subtitle="Sales by region"
  colorByLabel={regionColor}
  data={salesByRegion}
/>`;

const CODE_DONUT_CHART_DEFAULT = `const statusData = [
  { id: "done", label: "Completed", value: 421 },
  { id: "pending", label: "Pending", value: 156 },
];

<DonutChartLib
  title="Orders"
  data={statusData}
/>`;

const CODE_DONUT_CHART_COLOR_BY_LABEL = `const storesByRegion = [
  { id: "north", label: "North", value: 122 },
  { id: "south", label: "South", value: 91 },
  { id: "east", label: "East", value: 71 },
  // An explicit color takes precedence over colorByLabel.
  { id: "west", label: "West", value: 69, color: "var(--lana-chart-8)" },
];

<DonutChartLib
  title="Stores by region"
  subtitle="Explicit color takes precedence"
  colorByLabel={regionColor}
  data={storesByRegion}
/>`;

const CODE_LINE_CHART_DEFAULT = `const trendData = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 18 },
  { label: "Mar", value: 21 },
  { label: "Apr", value: 17 },
];

<LineChartLib
  title="Trend"
  subtitle="Single series, default palette"
  data={trendData}
/>`;

const CODE_LINE_CHART_COLOR = `<LineChartLib
  title="East region trend"
  subtitle="Single series, forced color"
  color="var(--lana-chart-3)"
  data={trendData}
/>`;

const CODE_LINE_CHART_MULTI_DEFAULT = `const lineComparison = [
  { label: "Jan", online: 12, store: 18 },
  { label: "Feb", online: 15, store: 16 },
  { label: "Mar", online: 19, store: 14 },
  { label: "Apr", online: 17, store: 13 },
];

<LineChartLib
  title="Compared trend"
  subtitle="Multi-series, default palette"
  data={lineComparison}
  series={[
    { dataKey: "online", label: "Online" },
    { dataKey: "store", label: "In store" },
  ]}
/>`;

const CODE_LINE_CHART_MULTI_COLOR_BY_LABEL = `const lineRegions = [
  { label: "Jan", north:12, south:18, east:9 },
  { label: "Feb", north:15, south:16, east:11 },
  { label: "Mar", north:19, south:14, east:13 },
  { label: "Apr", north:17, south:12, east:15 },
];

<LineChartLib
  title="Regions trend"
  subtitle="Multi-series, one color per category"
  colorByLabel={regionColor}
  data={lineRegions}
  series={[
    { dataKey: "north", label: "North" },
    { dataKey: "south", label: "South" },
    { dataKey: "east", label: "East" },
  ]}
/>`;

const CODE_DASHED_LINE_CHART_DEFAULT = `<DashedLineChartLib
  title="Estimated monthly sales"
  subtitle="Default palette"
  data={trendData}
/>`;

const CODE_DASHED_LINE_CHART_COLOR = `<DashedLineChartLib
  title="Estimated sales of the South region"
  subtitle="Forced color"
  color="var(--lana-chart-2)"
  data={trendData}
/>`;

const CODE_DASHED_LINE_CHART_MULTI_DEFAULT = `const dashedComparison = [
  { label: "Jan", projectionA: 12, projectionB: 18 },
  { label: "Feb", projectionA: 15, projectionB: 16 },
  { label: "Mar", projectionA: 19, projectionB: 14 },
  { label: "Apr", projectionA: 17, projectionB: 13 },
];

<DashedLineChartLib
  title="Compared projection"
  subtitle="Multi-series, default palette"
  data={dashedComparison}
  series={[
    { dataKey: "projectionA", label: "Projection A" },
    { dataKey: "projectionB", label: "Projection B" },
  ]}
/>`;

const CODE_DASHED_LINE_CHART_MULTI_COLOR_BY_LABEL = `<DashedLineChartLib
  title="Regions projection"
  subtitle="Multi-series, one color per category"
  colorByLabel={regionColor}
  data={lineRegions}
  series={[
    { dataKey: "north", label: "North" },
    { dataKey: "south", label: "South" },
    { dataKey: "east", label: "East" },
  ]}
/>`;

const CODE_STACKED_CHART = `const satisfactionByRegion = [
  { label: "North", satisfied: 12, neutral: 30, unsatisfied: 4 },
  { label: "South", satisfied: 40, neutral: 8, unsatisfied: 2 },
  { label: "East", satisfied: 9, neutral: 27, unsatisfied: 6 },
];

// One segment per series, stacked; without color, the palette applies in order.
<StackedBarChartLib
  title="Satisfaction by region"
  subtitle="Satisfied / Neutral / Dissatisfied"
  data={satisfactionByRegion}
  series={[
    { dataKey: "satisfied", label: "Satisfied", color: "var(--lana-ui-success)" },
    { dataKey: "neutral", label: "Neutral", color: "var(--lana-ui-warning)" },
    { dataKey: "unsatisfied", label: "Unsatisfied", color: "var(--lana-ui-danger)" },
  ]}
/>`;

const CODE_SCATTER_CHART_DEFAULT = `const genericScatterSeries = [
  {
    id: "series-a",
    label: "Series A",
    data: [
      { id: "a-1", x: 12, y: 45 },
      { id: "a-2", x: 18, y: 38 },
      { id: "a-3", x: 25, y: 61 },
    ],
  },
  {
    id: "series-b",
    label: "Series B",
    data: [
      { id: "b-1", x: 10, y: 52 },
      { id: "b-2", x: 22, y: 48 },
      { id: "b-3", x: 29, y: 57 },
    ],
  },
];

<ScatterChartLib
  title="Scatter plot"
  subtitle="Default palette"
  xLabel="X axis"
  yLabel="Y axis"
  series={genericScatterSeries}
/>`;

const CODE_SCATTER_CHART_THRESHOLDS = `// One row per category: y = rank + small offset; named ticks.
<ScatterChartLib
  title="Target reached per quarter"
  xMin={40}
  xMax={100}
  xSuffix="%"
  yTicks={[{ value: 0, label: "Q1" }, { value: 1, label: "Q2" }]}
  markerSize={4}
  referenceLines={[{ x: 50, label: "½" }, { x: 200 / 3, label: "2/3" }]}
  series={[
    { id: "below", label: "Below threshold", color: "var(--lana-ui-danger)",
      data: [{ id: "s-1", x: 48, y: 0.1, label: "StoreA · 48 %" }] },
    // ...
  ]}
/>`;

const CODE_SCATTER_CHART_TWO_AXES = `// Thresholds on both axes: vertical marker { x }, horizontal { y }.
<ScatterChartLib
  title="Yearly target and monthly target"
  xMin={0} xMax={100} xSuffix="%"
  yMin={0} yMax={100} ySuffix="%"
  referenceLines={[{ x: 200 / 3, label: "2/3" }, { y: 200 / 3, label: "2/3" }]}
  series={byThreshold}
  // "Color" selector: same points, other series.
  colorings={[
    { id: "threshold", label: "Threshold", series: byThreshold },
    { id: "region", label: "Region", series: byRegion },
  ]}
/>`;

const twoAxesScatterSeries = [
    {
        id: "above",
        label: "Above 2/3 on both axes",
        color: "var(--lana-ui-success)",
        data: [{ id: "d-1", x: 95, y: 78, label: "StoreA" }, { id: "d-2", x: 88, y: 70, label: "StoreB" }],
    },
    {
        id: "below",
        label: "Below 2/3 on the y axis only",
        color: "var(--lana-ui-danger)",
        data: [
            { id: "d-3", x: 92, y: 31, label: "StoreC" },
            { id: "d-4", x: 80, y: 18, label: "StoreD" },
            { id: "d-5", x: 70, y: 45, label: "StoreE" },
        ],
    },
];

const twoAxesByRegion = [
    { id: "north", label: "North", color: "var(--lana-chart-1)", data: [{ id: "d-1", x: 95, y: 78, label: "StoreA" }, { id: "d-3", x: 92, y: 31, label: "StoreC" }] },
    { id: "south", label: "South", color: "var(--lana-chart-2)", data: [{ id: "d-2", x: 88, y: 70, label: "StoreB" }, { id: "d-4", x: 80, y: 18, label: "StoreD" }, { id: "d-5", x: 70, y: 45, label: "StoreE" }] },
];

const CODE_SCATTER_CHART_COLOR_BY_LABEL = `const storeSeries = [
  {
    id: "north",
    label: "North",
    data: [
      { id: "n-1", x: 128, y: 91 },
      { id: "n-2", x: 154, y: 83 },
      { id: "n-3", x: 98, y: 89 },
    ],
  },
  {
    id: "south",
    label: "South",
    data: [
      { id: "s-1", x: 77, y: 95 },
      { id: "s-2", x: 66, y: 93 },
      { id: "s-3", x: 12, y: 97 },
    ],
  },
  // ...
];

<ScatterChartLib
  title="Store performance"
  subtitle="Orders vs satisfaction"
  colorByLabel={regionColor}
  xLabel="Orders"
  yLabel="Satisfaction (%)"
  series={storeSeries}
/>`;

const CODE_RADAR_CHART_DEFAULT = `<RadarChartLib
  title="Skills profile"
  subtitle="One axis per dimension, 0 at the center, 100 at the edge"
  axes={["Speed", "Accuracy", "Stamina", "Technique", "Teamwork"]}
  series={[
    { id: "a", label: "Profile A", data: [82, 40, 65, 20, 55] },
    { id: "b", label: "Profile B", data: [60, 85, 30, 70, 45] },
  ]}
/>`;

const CODE_RADAR_CHART_COLOR_BY_LABEL = `// N categories = N axes; one series per category, selectable with chips.
<RadarChartLib
  title="Similarity between regions"
  colorByLabel={regionColor}
  valueSuffix="%"
  selectable
  defaultSelected={["East"]}
  maxSelected={3}
  coloredAxes // axis labels in each category's color
  axes={["North", "South", "East", "West", "Center", "Overseas"]}
  series={[
    { id: "East", label: "East", data: [78, 88, 100, 55, 40, 30] },
    // ...one series per region
  ]}
/>`;

const radarAxesRegions = ["North", "South", "East", "West", "Center", "Overseas"];
const radarSeriesRegions = [
    { id: "North", label: "North", data: [100, 85, 78, 30, 22, 25] },
    { id: "South", label: "South", data: [85, 100, 88, 42, 30, 24] },
    { id: "East", label: "East", data: [78, 88, 100, 55, 40, 30] },
    { id: "West", label: "West", data: [30, 42, 55, 100, 82, 48] },
    { id: "Center", label: "Center", data: [22, 30, 40, 82, 100, 62] },
    { id: "Overseas", label: "Overseas", data: [25, 24, 30, 48, 62, 100] },
];

const salesByRegion = [
    { label: "North", value: 72 },
    { label: "South", value: 88 },
    { label: "East", value: 96 },
    { label: "West", value: 41 },
    { label: "Center", value: 41 },
    { label: "Overseas", value: 41 },
];

const monthlySales = [
    { label: "Jan", value: 12 },
    { label: "Feb", value: 18 },
    { label: "Mar", value: 21 },
    { label: "Apr", value: 17 },
];

const monthlyComparison = [
    { label: "Jan", online: 12, store: 18 },
    { label: "Feb", online: 15, store: 16 },
    { label: "Mar", online: 19, store: 14 },
];

const monthlyByRegion = [
    { label: "Jan", north:12, south:18, east:9 },
    { label: "Feb", north:15, south:16, east:11 },
    { label: "Mar", north:19, south:14, east:13 },
];

const regionSeries = [
    { dataKey: "north", label: "North" },
    { dataKey: "south", label: "South" },
    { dataKey: "east", label: "East" },
];

const channelData = [
    { label: "Online", value: 421 },
    { label: "In store", value: 156 },
    { label: "By phone", value: 23 },
];

const statusData = [
    { id: "done", label: "Completed", value: 421 },
    { id: "pending", label: "Pending", value: 156 },
];

const storesByRegion = [
    { id: "north", label: "North", value: 122 },
    { id: "south", label: "South", value: 91 },
    { id: "east", label: "East", value: 71 },
    { id: "west", label: "West", value: 69, color: "var(--lana-chart-8)" },
];

const trendData = [
    { label: "Jan", value: 12 },
    { label: "Feb", value: 18 },
    { label: "Mar", value: 21 },
    { label: "Apr", value: 17 },
];

const lineComparison = [
    { label: "Jan", online: 12, store: 18 },
    { label: "Feb", online: 15, store: 16 },
    { label: "Mar", online: 19, store: 14 },
    { label: "Apr", online: 17, store: 13 },
];

const lineRegions = [
    { label: "Jan", north:12, south:18, east:9 },
    { label: "Feb", north:15, south:16, east:11 },
    { label: "Mar", north:19, south:14, east:13 },
    { label: "Apr", north:17, south:12, east:15 },
];

const dashedComparison = [
    { label: "Jan", projectionA: 12, projectionB: 18 },
    { label: "Feb", projectionA: 15, projectionB: 16 },
    { label: "Mar", projectionA: 19, projectionB: 14 },
    { label: "Apr", projectionA: 17, projectionB: 13 },
];

const satisfactionByRegion = [
    { label: "North", satisfied: 12, neutral: 30, unsatisfied: 4 },
    { label: "South", satisfied: 40, neutral: 8, unsatisfied: 2 },
    { label: "East", satisfied: 9, neutral: 27, unsatisfied: 6 },
];

const satisfactionSeries = [
    { dataKey: "satisfied", label: "Satisfied", color: "var(--lana-ui-success)" },
    { dataKey: "neutral", label: "Neutral", color: "var(--lana-ui-warning)" },
    { dataKey: "unsatisfied", label: "Unsatisfied", color: "var(--lana-ui-danger)" },
];

/** "Banded" scatter: one row per category (integer y + small offset), status color, named tooltip. */
const thresholdScatterSeries = [
    {
        id: "below",
        label: "Below threshold",
        color: "var(--lana-ui-danger)",
        data: [
            { id: "s-1", x: 48, y: 0.1, label: "StoreA · 48 %" },
            { id: "s-2", x: 61, y: 0.9, label: "StoreB · 61 %" },
        ],
    },
    {
        id: "just",
        label: "Just above",
        color: "var(--lana-ui-warning)",
        data: [
            { id: "j-1", x: 67, y: -0.2, label: "StoreC · 67 %" },
            { id: "j-2", x: 70, y: 1.15, label: "StoreD · 70 %" },
        ],
    },
    {
        id: "large",
        label: "Comfortable margin",
        color: "var(--lana-ui-success)",
        data: [
            { id: "l-1", x: 82, y: 0.2, label: "StoreE · 82 %" },
            { id: "l-2", x: 95, y: -0.1, label: "StoreF · 95 %" },
            { id: "l-3", x: 88, y: 1, label: "StoreG · 88 %" },
            { id: "l-4", x: 100, y: 0.85, label: "StoreH · 100 %" },
        ],
    },
];

const genericScatterSeries = [
    {
        id: "series-a",
        label: "Series A",
        data: [
            { id: "a-1", x: 12, y: 45 },
            { id: "a-2", x: 18, y: 38 },
            { id: "a-3", x: 25, y: 61 },
        ],
    },
    {
        id: "series-b",
        label: "Series B",
        data: [
            { id: "b-1", x: 10, y: 52 },
            { id: "b-2", x: 22, y: 48 },
            { id: "b-3", x: 29, y: 57 },
        ],
    },
];

const storeSeries = [
    {
        id: "north",
        label: "North",
        data: [
            { id: "n-1", x: 128, y: 91 },
            { id: "n-2", x: 154, y: 83 },
            { id: "n-3", x: 98, y: 89 },
        ],
    },
    {
        id: "south",
        label: "South",
        data: [
            { id: "s-1", x: 77, y: 95 },
            { id: "s-2", x: 66, y: 93 },
            { id: "s-3", x: 12, y: 97 },
            { id: "s-4", x: 15, y: 100 },
            { id: "s-5", x: 45, y: 29 },
        ],
    },
    {
        id: "east",
        label: "East",
        data: [
            { id: "e-1", x: 42, y: 88 },
            { id: "e-2", x: 185, y: 64 },
            { id: "e-3", x: 21, y: 72 },
        ],
    },
];

export const getChartSection = () => [
    {
        title: "Bar chart",
        description: "One bar per item: a `label` and a `value`. The colors come from the theme.",
        code: CODE_BAR_CHART_DEFAULT,
        component: (
            <BarChartLib
                title="Monthly sales"
                subtitle="Single series, default palette"
                data={monthlySales}
            />
        ),
    },
    {
        title: "Bar chart, one color per category",
        description: "`colorByLabel` gives a category the same color in every chart of the application, whatever the order of the data.",
        code: CODE_BAR_CHART_COLOR_BY_LABEL,
        component: (
            <BarChartLib
                title="Sales by region"
                subtitle="One color per category"
                colorByLabel={regionColor}
                data={salesByRegion}
            />
        ),
    },
    {
        title: "Bar chart, several series",
        description: "Each item holds one value per series; `series` says which keys to draw and how to name them. A click on the legend filters the series.",
        code: CODE_BAR_CHART_MULTI_DEFAULT,
        component: (
            <BarChartLib
                title="Monthly comparison"
                subtitle="Multi-series, default palette"
                data={monthlyComparison}
                series={[
                    { dataKey: "online", label: "Online" },
                    { dataKey: "store", label: "In store" },
                ]}
            />
        ),
    },
    {
        title: "Bar chart, series with fixed colors",
        description: "With several series, `colorByLabel` applies to the names of the series.",
        code: CODE_BAR_CHART_MULTI_COLOR_BY_LABEL,
        component: (
            <BarChartLib
                title="Monthly sales by region"
                subtitle="One color per series"
                colorByLabel={regionColor}
                data={monthlyByRegion}
                series={regionSeries}
            />
        ),
    },
    {
        title: "Pie chart",
        description: "The parts of a whole, for five or six slices at most.",
        code: CODE_PIE_CHART_DEFAULT,
        component: (
            <PieChartLib
                title="Sales channels"
                subtitle="Default palette"
                data={channelData}
            />
        ),
    },
    {
        title: "Pie chart, one color per category",
        description: "The same function as for bars: a category keeps its color.",
        code: CODE_PIE_CHART_COLOR_BY_LABEL,
        component: (
            <PieChartLib
                title="Breakdown"
                subtitle="Sales by region"
                colorByLabel={regionColor}
                data={salesByRegion}
            />
        ),
    },
    {
        title: "Donut chart",
        description: "A pie with a hole; `innerRadius` and `outerRadius` set its thickness.",
        code: CODE_DONUT_CHART_DEFAULT,
        component: (
            <DonutChartLib
                title="Orders"
                data={statusData}
            />
        ),
    },
    {
        title: "Donut chart, color set in the data",
        description: "A `color` written in an item wins over `colorByLabel`.",
        code: CODE_DONUT_CHART_COLOR_BY_LABEL,
        component: (
            <DonutChartLib
                title="Stores by region"
                subtitle="Explicit color takes precedence"
                colorByLabel={regionColor}
                data={storesByRegion}
            />
        ),
    },
    {
        title: "Line chart",
        description: "A trend over time, one point per item.",
        code: CODE_LINE_CHART_DEFAULT,
        component: (
            <LineChartLib
                title="Trend"
                subtitle="Single series, default palette"
                data={trendData}
            />
        ),
    },
    {
        title: "Line chart with a chosen color",
        description: "`color` sets the color of a single line.",
        code: CODE_LINE_CHART_COLOR,
        component: (
            <LineChartLib
                title="East region trend"
                subtitle="Single series, forced color"
                color="var(--lana-chart-3)"
                data={trendData}
            />
        ),
    },
    {
        title: "Line chart, several series",
        description: "`series` lists the lines to compare.",
        code: CODE_LINE_CHART_MULTI_DEFAULT,
        component: (
            <LineChartLib
                title="Compared trend"
                subtitle="Multi-series, default palette"
                data={lineComparison}
                series={[
                    { dataKey: "online", label: "Online" },
                    { dataKey: "store", label: "In store" },
                ]}
            />
        ),
    },
    {
        title: "Line chart, series with fixed colors",
        description: "Each line takes the color of its category.",
        code: CODE_LINE_CHART_MULTI_COLOR_BY_LABEL,
        component: (
            <LineChartLib
                title="Regions trend"
                subtitle="Multi-series, one color per category"
                colorByLabel={regionColor}
                data={lineRegions}
                series={regionSeries}
            />
        ),
    },
    {
        title: "Stacked bar chart",
        description: "The total and its parts at once. The order of `series` is the order of the stack.",
        code: CODE_STACKED_CHART,
        component: (
            <StackedBarChartLib
                title="Satisfaction by region"
                subtitle="Satisfied / Neutral / Dissatisfied"
                data={satisfactionByRegion}
                series={satisfactionSeries}
            />
        ),
    },
    {
        title: "Dashed line chart",
        description: "Same props as the line chart. The dashes suit estimates and projections.",
        code: CODE_DASHED_LINE_CHART_DEFAULT,
        component: (
            <DashedLineChartLib
                title="Estimated monthly sales"
                subtitle="Default palette"
                data={trendData}
            />
        ),
    },
    {
        title: "Dashed line chart with a chosen color",
        description: "Use the color of the real data the projection extends.",
        code: CODE_DASHED_LINE_CHART_COLOR,
        component: (
            <DashedLineChartLib
                title="Estimated sales of the South region"
                subtitle="Forced color"
                color="var(--lana-chart-2)"
                data={trendData}
            />
        ),
    },
    {
        title: "Dashed line chart, several series",
        description: "Compare several scenarios.",
        code: CODE_DASHED_LINE_CHART_MULTI_DEFAULT,
        component: (
            <DashedLineChartLib
                title="Compared projection"
                subtitle="Multi-series, default palette"
                data={dashedComparison}
                series={[
                    { dataKey: "projectionA", label: "Projection A" },
                    { dataKey: "projectionB", label: "Projection B" },
                ]}
            />
        ),
    },
    {
        title: "Dashed line chart, series with fixed colors",
        description: "One projection per category, each in its own color.",
        code: CODE_DASHED_LINE_CHART_MULTI_COLOR_BY_LABEL,
        component: (
            <DashedLineChartLib
                title="Regions projection"
                subtitle="Multi-series, one color per category"
                colorByLabel={regionColor}
                data={lineRegions}
                series={regionSeries}
            />
        ),
    },
    {
        title: "Scatter chart",
        description: "Each point has an `x` and a `y`: look for a relation between two measures. Name both axes.",
        code: CODE_SCATTER_CHART_DEFAULT,
        component: (
            <ScatterChartLib
                title="Scatter plot"
                subtitle="Default palette"
                xLabel="X axis"
                yLabel="Y axis"
                series={genericScatterSeries}
            />
        ),
    },
    {
        title: "Scatter chart, one color per series",
        description: "Group the points in series to tell the categories apart.",
        code: CODE_SCATTER_CHART_COLOR_BY_LABEL,
        component: (
            <ScatterChartLib
                title="Store performance"
                subtitle="Orders vs satisfaction"
                colorByLabel={regionColor}
                xLabel="Orders"
                yLabel="Satisfaction (%)"
                series={storeSeries}
            />
        ),
    },
    {
        title: "Scatter chart with rows and thresholds",
        description: "`yTicks` replaces the scale with named rows, and `referenceLines` draws dashed thresholds.",
        code: CODE_SCATTER_CHART_THRESHOLDS,
        component: (
            <ScatterChartLib
                title="Target reached per quarter"
                subtitle="One point per store; dashed thresholds"
                xLabel="Target reached"
                xMin={40}
                xMax={100}
                xSuffix="%"
                yTicks={[{ value: 0, label: "Q1" }, { value: 1, label: "Q2" }]}
                markerSize={4}
                referenceLines={[{ x: 50, label: "½" }, { x: 200 / 3, label: "2/3" }]}
                series={thresholdScatterSeries}
            />
        ),
    },
    {
        title: "Scatter chart with a choice of colors",
        description: "`colorings` lets the reader choose what the colors mean: the same points, grouped another way.",
        code: CODE_SCATTER_CHART_TWO_AXES,
        component: (
            <ScatterChartLib
                title="Yearly target and monthly target"
                subtitle="Vertical and horizontal markers, unit on both axes"
                xLabel="Yearly target"
                yLabel="Monthly target"
                xMin={0}
                xMax={100}
                xSuffix="%"
                yMin={0}
                yMax={100}
                ySuffix="%"
                referenceLines={[{ x: 200 / 3, label: "2/3" }, { y: 200 / 3, label: "2/3" }]}
                series={twoAxesScatterSeries}
                colorings={[
                    { id: "threshold", label: "Threshold", series: twoAxesScatterSeries },
                    { id: "region", label: "Region", series: twoAxesByRegion },
                ]}
            />
        ),
    },
    {
        title: "Radar chart",
        description: "The profile of an item over several dimensions, at least three, from 0 in the center to `max` at the edge.",
        code: CODE_RADAR_CHART_DEFAULT,
        component: (
            <RadarChartLib
                title="Skills profile"
                subtitle="One axis per dimension, 0 at the center, 100 at the edge"
                axes={["Speed", "Accuracy", "Stamina", "Technique", "Teamwork"]}
                series={[
                    { id: "a", label: "Profile A", data: [82, 40, 65, 20, 55] },
                    { id: "b", label: "Profile B", data: [60, 85, 30, 70, 45] },
                ]}
            />
        ),
    },
    {
        title: "Radar chart with a selection",
        description: "With many series, `selectable` shows a chip for each one and draws the chosen ones only, up to `maxSelected`.",
        code: CODE_RADAR_CHART_COLOR_BY_LABEL,
        component: (
            <RadarChartLib
                title="Similarity between regions"
                subtitle="Click a region to show it (3 at most)"
                colorByLabel={regionColor}
                valueSuffix="%"
                selectable
                defaultSelected={["East"]}
                maxSelected={3}
                coloredAxes
                axes={radarAxesRegions}
                series={radarSeriesRegions}
            />
        ),
    },
    {
        title: "Load a chart on demand",
        description: "Every chart has a `Lazy…` version with the same props: its code is downloaded when the chart is first shown. Prefer it as a rule.",
        code: CODE_LAZY_CHART,
        component: (
            <LazyBarChartLib title="Sales per month" subtitle="Chart code loaded on first render" data={monthlySales} />
        ),
    },
    {
        title: "While the data loads",
        description: "The frame of a chart at its final height, without downloading the chart code.",
        code: CODE_CHART_LOADING_FRAME,
        component: <ChartLoadingFrameLib title="Sales per month" subtitle="Waiting for data" />,
    },
];
