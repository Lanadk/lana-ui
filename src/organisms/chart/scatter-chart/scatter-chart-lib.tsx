"use client";

import React, { useState } from "react";
import { useLanaLabels, useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { useBreakpoint } from "@/_core/hooks/use-breakpoint";
import { ScatterChart } from "@mui/x-charts/ScatterChart";
import { ChartsReferenceLine } from "@mui/x-charts/ChartsReferenceLine";
import type { ScatterValueType } from "@mui/x-charts/models";
import { ChartContainerLib } from "@/organisms/chart/wrapper/chart-container-lib";
import {
    axisTextColor,
    cartesianChartSx,
    chartTooltipSlotProps,
} from "@/organisms/chart/theme/chart.config";
import {defaultChartColors} from "@/organisms/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/organisms/chart/theme/chart-number-format";
import { type ChartColorByLabel, withLabelColors } from "@/organisms/chart/theme/chart-colors";
import { ChartLegendLib, buildLegendItems, toggleLegendSelection } from "@/organisms/chart/wrapper/chart-legend-lib";

export type ScatterPoint = {
    id: string | number;
    x: number;
    y: number;
    z?: number;
    /** Tooltip text of the point (otherwise "(x, y)"). */
    label?: string;
};

export type ScatterSeriesLib = {
    id: string;
    label: string;
    data: ScatterPoint[];
    /** Forced color (e.g. `var(--lana-ui-danger)`); otherwise `colorByLabel`, then the palette. */
    color?: string;
};

/**
 * Reference line (a threshold): vertical with `x`, horizontal with `y`; label at the top or on the left.
 * `shortLabel` replaces `label` on phones, where space is short.
 */
export type ScatterReferenceLine = ({ x: number } | { y: number }) & { label: string; shortLabel?: string };

/** A coloring offered to the reader: the same points, split into other series (e.g. by category). */
export type ScatterColoring = { id: string; label: string; series: ScatterSeriesLib[] };

/** Named tick of the vertical axis (e.g. one row per category, "banded" scatter). */
export type ScatterAxisTick = { value: number; label: string };

type ScatterChartLibProps = {
    series: ScatterSeriesLib[];
    title?: string;
    subtitle?: string;
    xLabel?: string;
    yLabel?: string;
    height?: number;
    loading?: boolean;
    emptyLabel?: string;
    className?: string;
    showLegend?: boolean;
    /** Color specific to each series' label (otherwise the palette). */
    colorByLabel?: ChartColorByLabel;
    /** Point radius, in px (MUI default: 4). */
    markerSize?: number;
    referenceLines?: ScatterReferenceLine[];
    xMin?: number;
    xMax?: number;
    /**
     * Unit appended to the horizontal axis ticks (e.g. "%"). A string,
     * not a function: the component stays usable from a server component.
     */
    xSuffix?: string;
    yMin?: number;
    yMax?: number;
    /** Unit appended to the vertical axis ticks (ignored with `yTicks`). */
    ySuffix?: string;
    /** Named ticks of the vertical axis: only these are drawn. */
    yTicks?: ScatterAxisTick[];
    /**
     * Colorings the reader can choose from (selector under the title); the first one
     * is shown first. With two or more, they replace `series`.
     */
    colorings?: ScatterColoring[];
    /** Locale used to format the ticks. */
    locale?: string;
};

export const ScatterChartLib: React.FC<ScatterChartLibProps> = ({
                                                                    series,
                                                                    title,
                                                                    subtitle,
                                                                    xLabel,
                                                                    yLabel,
                                                                    height = 360,
                                                                    loading = false,
                                                                    emptyLabel,
                                                                    className,
                                                                    showLegend = true,
                                                                    colorByLabel,
                                                                    markerSize,
                                                                    referenceLines = [],
                                                                    xMin,
                                                                    xMax,
                                                                    xSuffix,
                                                                    yMin,
                                                                    yMax,
                                                                    ySuffix,
                                                                    yTicks,
                                                                    colorings = [],
                                                                    locale,
                                                                }) => {
    const labels = useLanaLabels().chart;
    const contextLocale = useLanaLocale();
    locale ??= contextLocale;
    const formatValue = useChartValueFormatter(locale);
    const phone = useBreakpoint() === "phone";
    const [coloringId, setColoringId] = useState(colorings[0]?.id);
    const canChooseColoring = colorings.length >= 2;
    const coloring = canChooseColoring ? colorings.find((c) => c.id === coloringId) ?? colorings[0] : undefined;
    const shownSeries = coloring?.series ?? series;
    // Series picked in the legend (empty = all), specific to each coloring.
    const [selection, setSelection] = useState<{ coloring?: string; ids: string[] }>({ ids: [] });
    const pickedIds = selection.coloring === coloring?.id ? selection.ids : [];
    const pick = (ids: string[]) => setSelection({ coloring: coloring?.id, ids });
    const empty = shownSeries.length === 0 || shownSeries.every((s) => s.data.length === 0);

    // Color fixed before any filtering: a hidden series does not shift the others' colors.
    const seriesWithColors = withLabelColors(shownSeries, colorByLabel, defaultChartColors).map((s) => {
        const labels = new Map(s.data.filter((p) => p.label).map((p) => [p.id, p.label as string]));
        return {
            ...s,
            ...(markerSize ? { markerSize } : {}),
            valueFormatter: (v: ScatterValueType | null) =>
                v ? (v.id != null ? labels.get(v.id) : undefined) ?? `(${formatValue(v.x as number)} ; ${formatValue(v.y as number)})` : "",
        };
    });
    // MUI crashes on a series without points ("Unexpected numItems value: 0"): empty and hidden series are left out.
    const drawnSeries = seriesWithColors.filter((s) => s.data.length > 0 && (pickedIds.length === 0 || pickedIds.includes(s.id)));
    const yTickLabels = yTicks ? new Map(yTicks.map((t) => [t.value, t.label])) : null;
    const tickFormatter = (suffix?: string) => (v: number) =>
        suffix ? `${v.toLocaleString(locale, { maximumFractionDigits: 1 })} ${suffix}` : formatValue(v);

    return (
        <ChartContainerLib
            title={title}
            subtitle={subtitle}
            loading={loading}
            empty={empty}
            emptyLabel={emptyLabel}
            className={className}
            height={height}
            // HTML legend under the drawing: MUI's adds to `height` and pushed the horizontal axis title out of the frame.
            legend={(
                <>
                    {xLabel && <p className="chart-lib__axis-title">{xLabel}</p>}
                    {showLegend && (
                        <ChartLegendLib
                            items={buildLegendItems(seriesWithColors, defaultChartColors)}
                            {...(shownSeries.length >= 2
                                ? { selected: pickedIds, onToggle: (id: string) => pick(toggleLegendSelection(pickedIds, id)), onReset: () => pick([]) }
                                : {})}
                        />
                    )}
                </>
            )}
            toolbar={canChooseColoring && coloring ? (
                <div role="group" aria-label={labels.pointColor} className="tabs-lib tabs-lib--segmented">
                    {colorings.map(({ id, label }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={id === coloring.id}
                            className={cn("tabs-lib__tab", id === coloring.id && "tabs-lib__tab--active")}
                            onClick={() => setColoringId(id)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            ) : undefined}
        >
            <ScatterChart
                height={height}
                margin={{ left: 4, right: 28, top: 16, bottom: 4 }}
                colors={defaultChartColors}
                xAxis={[
                    {
                        // Axis title rendered in HTML under the drawing: MUI's SVG text does not wrap and was cut on narrow screens.
                        min: xMin,
                        max: xMax,
                        valueFormatter: tickFormatter(xSuffix),
                        // MUI adds 20px to the default height (25px) when
                        // a `label` is given, i.e. 45px for TWO lines of
                        // text (ticks + unit label) — too tight combined
                        // with the overflow: hidden container, the unit label
                        // got cut.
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
                        label: yLabel,
                        min: yMin,
                        max: yMax,
                        valueFormatter: tickFormatter(ySuffix),
                        ...(yTicks && yTickLabels
                            ? {
                                min: Math.min(...yTicks.map((t) => t.value)) - 0.5,
                                max: Math.max(...yTicks.map((t) => t.value)) + 0.5,
                                tickInterval: yTicks.map((t) => t.value),
                                valueFormatter: (v: number) => yTickLabels.get(v) ?? "",
                                disableTicks: true,
                            }
                            : {}),
                        // Same logic as xAxis, in width: 45px/65px by
                        // default (label or not) to fit ticks + a vertically
                        // rotated unit label. With named ticks,
                        // just enough for a short label: the rest goes to the drawing.
                        width: yLabel ? 80 : yTicks ? 28 : 55,
                        tickLabelStyle: {
                            fill: axisTextColor,
                            color: axisTextColor,
                            fontSize: 12,
                            // Row labels laid along the axis: they only take one line of width.
                            ...(yTicks ? { angle: -90, textAnchor: "middle" } : {}),
                        },
                        labelStyle: {
                            fill: axisTextColor,
                            color: axisTextColor,
                        },
                    },
                ]}
                series={drawnSeries}
                hideLegend
                slotProps={chartTooltipSlotProps}
                sx={cartesianChartSx}
            >
                {referenceLines.map((r) => (
                    <ChartsReferenceLine
                        key={"x" in r ? `x${r.x}-${r.label}` : `y${r.y}-${r.label}`}
                        {...("x" in r ? { x: r.x } : { y: r.y })}
                        label={phone && r.shortLabel ? r.shortLabel : r.label}
                        labelAlign="start"
                        lineStyle={{ stroke: axisTextColor, strokeDasharray: "4 4" }}
                        // Vertical threshold: label laid along the line (angle read by ChartsText), not horizontal, where two close thresholds overlap. The halo keeps the text readable over the points.
                        labelStyle={{
                            fill: axisTextColor,
                            fontSize: 12,
                            paintOrder: "stroke",
                            stroke: "var(--lana-surface-2)",
                            strokeWidth: 3,
                            ...("x" in r ? { angle: -90, textAnchor: "end" } : {}),
                        }}
                    />
                ))}
            </ScatterChart>
        </ChartContainerLib>
    );
};
