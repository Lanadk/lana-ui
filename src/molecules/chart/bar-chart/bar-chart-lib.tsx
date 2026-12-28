"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import {BarChart} from "@mui/x-charts/BarChart";
import {ChartContainerLib} from "@/molecules/chart/wrapper/chart-container-lib";
import {ChartLegendLib, buildLegendItems} from "@/molecules/chart/wrapper/chart-legend-lib";
import {
    axisTextColor,
    cartesianChartSx,
    chartTooltipSlotProps,
} from "@/molecules/chart/theme/chart.config";
import {defaultChartColors} from "@/molecules/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/molecules/chart/theme/chart-number-format";
import type {ChartColorByLabel} from "@/molecules/chart/theme/chart-colors";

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

const tickLabelStyle = {
    fill: axisTextColor,
    color: axisTextColor,
    fontSize: 12,
};

const labelStyle = {
    fill: axisTextColor,
    color: axisTextColor,
};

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
            // By default MUI reserves a fixed 25px height for the
            // bottom ticks (constants/index.js, DEFAULT_AXIS_SIZE_HEIGHT)
            // — it does NOT adapt to the text length. Combined with the
            // `.chart-lib__body` container (fixed height + overflow:
            // hidden), a label overflowing these 25px is
            // silently cut instead of pushing the
            // container. More room is reserved explicitly.
            height: 36,
            tickLabelStyle,
            labelStyle,
            ...(colorPerBar
                ? {
                    colorMap: {
                        type: "ordinal" as const,
                        values: data.map((item) => String(item.label)),
                        colors: data.map((item, i) =>
                            colorByLabel(String(item.label)) ?? defaultChartColors[i % defaultChartColors.length] ?? ""),
                        unknownColor: defaultChartColors[0],
                    },
                }
                : {}),
        },
    ];

    const yAxis = [{tickLabelStyle, labelStyle, valueFormatter: formatValue}];

    const resolvedSeries = isMultiSeries
        ? series.map((item) => {
            const color = item.color ?? colorByLabel?.(item.label);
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
