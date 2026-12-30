"use client";

import React from "react";
import { BarChartLib, type BarChartLibProps } from "@/organisms/chart/bar-chart/bar-chart-lib";

/** One bar: its label and one value per segment (key = a series' `dataKey`). */
export type StackedBarDatum = {
    label: string;
    [key: string]: string | number | null | undefined;
};

/** A stacked segment: its key in the rows, its label, its color (otherwise the palette). */
export type StackedBarSeriesConfig = {
    dataKey: string;
    label: string;
    color?: string;
};

type StackedBarChartLibProps = Omit<BarChartLibProps, "data" | "series"> & {
    data: StackedBarDatum[];
    series: StackedBarSeriesConfig[];
};

/** `BarChartLib` whose series are all stacked in one bar. */
export const StackedBarChartLib: React.FC<StackedBarChartLibProps> = ({ data, series, ...props }) => (
    <BarChartLib
        {...props}
        // Without series there is nothing to stack: shown as empty.
        data={series.length === 0 ? [] : data}
        series={series.map(({ dataKey, label, color }) => ({ dataKey, label, stack: "total", ...(color ? { color } : {}) }))}
    />
);
