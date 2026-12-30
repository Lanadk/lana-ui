"use client";

import React from "react";
import { ChartContainerLib } from "@/organisms/chart/wrapper/chart-container-lib";
import { BarChart } from "@mui/x-charts/BarChart";
import { ChartLegendLib, buildLegendItems } from "@/organisms/chart/wrapper/chart-legend-lib";
import {
    axisTextColor,
    cartesianChartSx,
    chartTooltipSlotProps,
} from "@/organisms/chart/theme/chart.config";
import {defaultChartColors} from "@/organisms/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/organisms/chart/theme/chart-number-format";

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

type StackedBarChartLibProps = {
    data: StackedBarDatum[];
    series: StackedBarSeriesConfig[];
    title?: string;
    subtitle?: string;
    loading?: boolean;
    height?: number;
    emptyLabel?: string;
    className?: string;
};

export const StackedBarChartLib: React.FC<StackedBarChartLibProps> = ({
                                                                          data,
                                                                          series,
                                                                          title,
                                                                          subtitle,
                                                                          loading = false,
                                                                          height = 320,
                                                                          emptyLabel,
                                                                          className,
                                                                      }) => {
    const formatValue = useChartValueFormatter();
    const empty = data.length === 0 || series.length === 0;

    return (
        <ChartContainerLib
            title={title}
            subtitle={subtitle}
            loading={loading}
            empty={empty}
            emptyLabel={emptyLabel}
            className={className}
            height={height}
            legend={<ChartLegendLib items={buildLegendItems(series, defaultChartColors)} />}
        >
            <BarChart
                hideLegend
                slotProps={chartTooltipSlotProps}
                dataset={data}
                colors={defaultChartColors}
                height={height}
                xAxis={[
                    {
                        scaleType: "band",
                        dataKey: "label",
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
                series={series.map((s) => ({
                    dataKey: s.dataKey,
                    label: s.label,
                    stack: "total",
                    valueFormatter: formatValue,
                    ...(s.color ? { color: s.color } : {}),
                }))}
                sx={cartesianChartSx}
            />
        </ChartContainerLib>
    );
};
