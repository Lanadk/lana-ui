"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import {BarChart} from "@mui/x-charts/BarChart";
import {ChartContainerLib} from "@/organisms/chart/wrapper/chart-container-lib";
import {ChartLegendLib, buildLegendItems} from "@/organisms/chart/wrapper/chart-legend-lib";
import {
    axisTextStyles,
    cartesianChartSx,
    chartTooltipSlotProps,
    X_AXIS_HEIGHT,
} from "@/organisms/chart/theme/chart.config";
import {defaultChartColors} from "@/organisms/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/organisms/chart/theme/chart-number-format";
import type {ChartColorByLabel} from "@/organisms/chart/theme/chart-colors";
import { safeColor } from "@/_core/utils/safe-color";

export type BarChartDatum = {
    label: string;
    value: number;
};

export type BarChartDatasetRow = {
    label: string;
    [key: string]: string | number | null | undefined;
};

export type BarChartSeriesConfig = {
    dataKey: string;
    label: string;
    stack?: string;
    color?: string;
};

export interface BarChartLibProps {
    data: BarChartDatum[] | BarChartDatasetRow[];
    title?: string;
    subtitle?: string;
    loading?: boolean;
    height?: number;
    emptyLabel?: string;
    className?: string;
    /**
     * Color specific to a label. Single series: each bar takes its
     * label's color (and the legend disappears). Several series:
     * each series takes its label's color.
     */
    colorByLabel?: ChartColorByLabel;
    series?: BarChartSeriesConfig[];
}

export const BarChartLib: React.FC<BarChartLibProps> = ({
                                                            data,
                                                            title,
                                                            subtitle,
                                                            loading = false,
                                                            height = 320,
                                                            emptyLabel,
                                                            className,
                                                            colorByLabel,
                                                            series,
                                                        }) => {
    const labels = useLanaLabels().common;
    const formatValue = useChartValueFormatter();
    const empty = data.length === 0;
    const isMultiSeries = Array.isArray(series) && series.length > 0;
    const colorPerBar = !isMultiSeries && colorByLabel !== undefined;

    const xAxis = [
        {
            scaleType: "band" as const,
            dataKey: "label",
            height: X_AXIS_HEIGHT,
            ...axisTextStyles,
            ...(colorPerBar
                ? {
                    colorMap: {
                        type: "ordinal" as const,
                        values: data.map((item) => String(item.label)),
                        colors: data.map((item, i) =>
                            safeColor(colorByLabel(String(item.label))) ?? defaultChartColors[i % defaultChartColors.length] ?? ""),
                        unknownColor: defaultChartColors[0],
                    },
                }
                : {}),
        },
    ];

    const yAxis = [{ ...axisTextStyles, valueFormatter: formatValue }];

    const resolvedSeries = isMultiSeries
        ? series.map(({ color: requestedColor, ...item }) => {
            const color = safeColor(requestedColor) ?? safeColor(colorByLabel?.(item.label));
            return {...item, ...(color ? {color} : {}), valueFormatter: formatValue};
        })
        : [
            {
                dataKey: "value",
                label: title ?? labels.value,
                valueFormatter: formatValue,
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
            legend={!colorPerBar && <ChartLegendLib items={buildLegendItems(resolvedSeries, defaultChartColors)} />}
        >
            <BarChart
                height={height}
                dataset={data}
                colors={defaultChartColors}
                xAxis={xAxis}
                yAxis={yAxis}
                hideLegend
                slotProps={chartTooltipSlotProps}
                series={resolvedSeries}
                sx={cartesianChartSx}
            />
        </ChartContainerLib>
    );
};
