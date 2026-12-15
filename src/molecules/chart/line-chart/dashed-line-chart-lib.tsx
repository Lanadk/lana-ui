"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { LineChart } from "@mui/x-charts/LineChart";
import { ChartContainerLib } from "@/molecules/chart/wrapper/chart-container-lib";
import {
    axisTextColor,
    cartesianChartSx,
} from "@/molecules/chart/theme/chart.config";
import {defaultChartColors} from "@/molecules/chart/theme/chart-default-theme";
import type {ChartColorByLabel} from "@/molecules/chart/theme/chart-colors";

export type DashedLineDatum = {
    label: string;
    value: number;
};

export type DashedLineDatasetRow = {
    label: string;
    [key: string]: string | number | null | undefined;
};

export type DashedLineSeriesConfig = {
    dataKey: string;
    label: string;
    color?: string;
};

type DashedLineChartLibProps = {
    data: DashedLineDatum[] | DashedLineDatasetRow[];
    title?: string;
    subtitle?: string;
    loading?: boolean;
    height?: number;
    emptyLabel?: string;
    className?: string;
    /** Line color, with a single series (otherwise the palette). */
    color?: string;
    /** Color specific to each series' label, with several series. */
    colorByLabel?: ChartColorByLabel;
    series?: DashedLineSeriesConfig[];
};

export const DashedLineChartLib: React.FC<DashedLineChartLibProps> = ({
                                                                          data,
                                                                          title,
                                                                          subtitle,
                                                                          loading = false,
                                                                          height = 320,
                                                                          emptyLabel,
                                                                          className,
                                                                          color,
                                                                          colorByLabel,
                                                                          series,
                                                                      }) => {
    const labels = useLanaLabels().common;
    const empty = data.length === 0;
    const isMultiSeries = Array.isArray(series) && series.length > 0;

    const resolvedSeries = isMultiSeries
        ? series.map((item) => {
            const seriesColor = item.color ?? colorByLabel?.(item.label);
            return {
                dataKey: item.dataKey,
                label: item.label,
                ...(seriesColor ? { color: seriesColor } : {}),
            };
        })
        : [
            {
                data: (data as DashedLineDatum[]).map((d) => d.value),
                label: title ?? labels.value,
                ...(color ? { color } : {}),
            },
        ];

    return (
        <ChartContainerLib
            title={title}
            subtitle={subtitle}
            loading={loading}
            empty={empty}
            emptyLabel={emptyLabel}
            className={className}
            height={height}
        >
            <LineChart
                height={height}
                dataset={isMultiSeries ? (data as DashedLineDatasetRow[]) : undefined}
                colors={defaultChartColors}
                xAxis={[
                    {
                        scaleType: "point",
                        // See LineChartLib: with multiple series, `dataKey` (not
                        // `data`) to stay bound to the given `dataset`.
                        ...(isMultiSeries ? { dataKey: "label" } : { data: data.map((d) => d.label) }),
                        // See BarChartLib: the default tick height is fixed
                        // (25px, does not adapt to the text) + container with
                        // overflow: hidden = text cut without a safety margin.
                        height: 36,
                        tickLabelStyle: {
                            fill: axisTextColor,
                            color: axisTextColor,
                            fontSize: 12,
                        },
                        labelStyle: {
                            fill: axisTextColor,
                            color: axisTextColor,
                        },
                    },
                ]}
                yAxis={[
                    {
                        tickLabelStyle: {
                            fill: axisTextColor,
                            color: axisTextColor,
                            fontSize: 12,
                        },
                        labelStyle: {
                            fill: axisTextColor,
                            color: axisTextColor,
                        },
                    },
                ]}
                series={resolvedSeries}
                sx={{
                    ...cartesianChartSx,
                    "& .MuiLineElement-root": {
                        strokeDasharray: "6 4",
                    },
                }}
            />
        </ChartContainerLib>
    );
};
