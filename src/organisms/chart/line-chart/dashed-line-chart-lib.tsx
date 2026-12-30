"use client";

import React from "react";
import {
    LineChartLib,
    type LineChartDatasetRow,
    type LineChartDatum,
    type LineChartSeriesConfig,
} from "@/organisms/chart/line-chart/line-chart-lib";

/** @deprecated Use `LineChartDatum`. */
export type DashedLineDatum = LineChartDatum;
/** @deprecated Use `LineChartDatasetRow`. */
export type DashedLineDatasetRow = LineChartDatasetRow;
/** @deprecated Use `LineChartSeriesConfig`. */
export type DashedLineSeriesConfig = LineChartSeriesConfig;

/** @deprecated Use `LineChartLib` with `dashed`. */
export const DashedLineChartLib: React.FC<Omit<React.ComponentProps<typeof LineChartLib>, "dashed">> = (props) => <LineChartLib {...props} dashed />;
