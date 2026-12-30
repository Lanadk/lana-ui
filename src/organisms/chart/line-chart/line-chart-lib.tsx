"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { LineChart } from "@mui/x-charts/LineChart";
import { ChartsReferenceLine } from "@mui/x-charts/ChartsReferenceLine";
import { ChartContainerLib } from "@/organisms/chart/wrapper/chart-container-lib";
import { ChartLegendLib, buildLegendItems } from "@/organisms/chart/wrapper/chart-legend-lib";
import {
    axisTextColor,
    cartesianChartSx,
    axisTextStyles,
    chartTooltipSlotProps,
    X_AXIS_HEIGHT,
} from "@/organisms/chart/theme/chart.config";
import {defaultChartColors} from "@/organisms/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/organisms/chart/theme/chart-number-format";
import type {ChartColorByLabel} from "@/organisms/chart/theme/chart-colors";
import { safeColor } from "@/_core/utils/safe-color";

export type LineChartDatum = {
    label: string;
    value: number;
};

export type LineChartDatasetRow = {
    label: string;
    [key: string]: string | number | null | undefined;
};

export type LineChartSeriesConfig = {
    dataKey: string;
    label: string;
    color?: string;
};

type LineChartLibProps = {
    data: LineChartDatum[] | LineChartDatasetRow[];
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
    series?: LineChartSeriesConfig[];
    /** Dashed lines, e.g. for a forecast. */
    dashed?: boolean;
    /**
     * Vertical markers: `at` = a label of the x axis (e.g. "2024-07"),
     * `label` = the marker text (e.g. "New release"). A marker whose
     * `at` is not on the axis is ignored.
     */
    markers?: { at: string; label: string }[];
};

const dashedChartSx = { ...cartesianChartSx, "& .MuiLineElement-root": { strokeDasharray: "6 4" } };

export const LineChartLib: React.FC<LineChartLibProps> = ({
                                                              data,
                                                              title,
                                                              subtitle,
                                                              loading = false,
                                                              height = 320,
                                                              emptyLabel,
                                                              className,
                                                              color: requestedColor,
                                                              colorByLabel,
                                                              series,
                                                              dashed = false,
                                                              markers = [],
                                                          }) => {
    const labels = useLanaLabels().common;
    const formatValue = useChartValueFormatter();
    const color = safeColor(requestedColor);
    const empty = data.length === 0;
    const axisLabels = new Set(data.map((d) => d.label));
    const visibleMarkers = markers.filter((m) => axisLabels.has(m.at));
    const isMultiSeries = Array.isArray(series) && series.length > 0;

    const resolvedSeries = isMultiSeries
        ? series.map((item) => {
            const seriesColor = safeColor(item.color) ?? safeColor(colorByLabel?.(item.label));
            return {
                dataKey: item.dataKey,
                label: item.label,
                ...(seriesColor ? { color: seriesColor } : {}),
                valueFormatter: formatValue,
            };
        })
        : [
            {
                data: (data as LineChartDatum[]).map((d) => d.value),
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
                dataset={isMultiSeries ? (data as LineChartDatasetRow[]) : undefined}
                colors={defaultChartColors}
                xAxis={[
                    {
                        scaleType: "point",
                        // With multiple series, `dataKey` (not `data`) — with a
                        // given `dataset`, MUI needs to pick the
                        // axis values from that same dataset; a `data`
                        // array computed separately is not bound to the
                        // dataset rows and yields an empty chart (see BarChartLib,
                        // which already uses `dataKey` for its dataset mode).
                        ...(isMultiSeries ? { dataKey: "label" } : { data: data.map((d) => d.label) }),
                        height: X_AXIS_HEIGHT,
                        ...axisTextStyles,
                    },
                ]}
                yAxis={[
                    {
                        valueFormatter: formatValue,
                        ...axisTextStyles,
                    },
                ]}
                series={resolvedSeries}
                sx={dashed ? dashedChartSx : cartesianChartSx}
            >
                {visibleMarkers.map((m) => (
                    <ChartsReferenceLine
                        key={`${m.at}-${m.label}`}
                        x={m.at}
                        label={m.label}
                        labelAlign="start"
                        lineStyle={{ stroke: axisTextColor, strokeDasharray: "4 4" }}
                        labelStyle={{ fill: axisTextColor, fontSize: 11 }}
                    />
                ))}
            </LineChart>
        </ChartContainerLib>
    );
};
