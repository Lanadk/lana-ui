"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { LineChart } from "@mui/x-charts/LineChart";
import { ChartContainerLib } from "@/organisms/chart/wrapper/chart-container-lib";
import { ChartLegendLib, buildLegendItems } from "@/organisms/chart/wrapper/chart-legend-lib";
import {
    axisTextColor,
    cartesianChartSx,
    chartTooltipSlotProps,
} from "@/organisms/chart/theme/chart.config";
import {defaultChartColors} from "@/organisms/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/organisms/chart/theme/chart-number-format";
import type {ChartColorByLabel} from "@/organisms/chart/theme/chart-colors";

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
    const formatValue = useChartValueFormatter();
    const empty = data.length === 0;
    const isMultiSeries = Array.isArray(series) && series.length > 0;

    const resolvedSeries = isMultiSeries
        ? series.map((item) => {
            const seriesColor = item.color ?? colorByLabel?.(item.label);
            return {
                dataKey: item.dataKey,
                label: item.label,
                ...(seriesColor ? { color: seriesColor } : {}),
                valueFormatter: formatValue,
            };
        })
        : [
            {
                data: (data as DashedLineDatum[]).map((d) => d.value),
                label: title ?? labels.value,
                valueFormatter: formatValue,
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
            legend={<ChartLegendLib items={buildLegendItems(resolvedSeries.map((s): { label: string; color?: string } => ({ label: s.label, ...(s.color ? { color: s.color } : {}) })), defaultChartColors)} />}
        >
            <LineChart
                hideLegend
                slotProps={chartTooltipSlotProps}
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
                        valueFormatter: formatValue,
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
