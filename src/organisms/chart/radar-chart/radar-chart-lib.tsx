"use client";

import React, { useMemo, useState } from "react";
import { useLanaLabels, useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { RadarChart } from "@mui/x-charts/RadarChart";
import { useDrawingArea, useRadiusAxes, useRotationAxis } from "@mui/x-charts/hooks";
import { ChartContainerLib } from "@/organisms/chart/wrapper/chart-container-lib";
import { ChartLegendLib, buildLegendItems } from "@/organisms/chart/wrapper/chart-legend-lib";
import { axisTextColor, gridColor, chartTooltipSlotProps} from "@/organisms/chart/theme/chart.config";
import { defaultChartColors } from "@/organisms/chart/theme/chart-default-theme";
import { type ChartColorByLabel, withLabelColors } from "@/organisms/chart/theme/chart-colors";
import {
    initialRadarSelection,
    toggleRadarSelection,
} from "@/organisms/chart/radar-chart/radar-chart-lib.helpers";
import { safeColor } from "@/_core/utils/safe-color";

export type RadarSeriesLib = {
    id: string;
    /** Series name (legend, tooltip); gives its color with `colorByLabel`. */
    label: string;
    /** One value per axis, in the order of `axes`. */
    data: number[];
    /** Forced color (e.g. `var(--lana-chart-3)`); otherwise `colorByLabel`, then the palette. */
    color?: string;
};

type RadarChartLibProps = {
    /** The N axes of the radar (N ≥ 3), in rotation order. */
    axes: string[];
    series: RadarSeriesLib[];
    title?: string;
    subtitle?: string;
    height?: number;
    loading?: boolean;
    emptyLabel?: string;
    className?: string;
    /** Color specific to a series or axis label (otherwise the palette). */
    colorByLabel?: ChartColorByLabel;
    /** Value at the edge of the radar (the center is 0). Default: 100. */
    max?: number;
    /** Unit appended to the values in the tooltip (e.g. "%"). */
    valueSuffix?: string;
    /**
     * Makes the series selectable: one chip per series above the radar,
     * only the checked series are drawn. Without this option, all
     * series are drawn, with a plain legend.
     */
    selectable?: boolean;
    /** Ids of the series checked initially (default: the first one). */
    defaultSelected?: string[];
    /** Maximum number of series checked at once (default: 3). */
    maxSelected?: number;
    /** Label above the selection chips. */
    selectLabel?: string;
    /**
     * Colors each axis label: color of the series with the same label
     * (the "one axis = one entity = one series" case), otherwise the one
     * `colorByLabel` gives the axis label.
     */
    coloredAxes?: boolean;
    /** Angle of the first axis in degrees, clockwise from the top (default: 0). */
    startAngle?: number;
    /** Locale used to format the values. */
    locale?: string;
};

/**
 * Colored axis labels, drawn instead of MUI's (which only have
 * one color for all): same positions as MUI (computation from its
 * unexported `useRadarMetricData`), a dot and the name in the color
 * of the axis.
 */
function ColoredMetricLabels({ axes, colors }: { axes: string[]; colors: (string | undefined)[] }) {
    const rotationAxis = useRotationAxis();
    const { radiusAxis } = useRadiusAxes();
    const area = useDrawingArea();
    if (!rotationAxis) return null;

    const cx = area.left + area.width / 2;
    const cy = area.top + area.height / 2;
    const labelGap = 10;

    return (
        <g className="radar-chart-lib__axis-labels">
            {axes.map((axisName, i) => {
                // Rotation axis of a radar: band scale over the axis names (generic MUI typing).
                const rad = (rotationAxis.scale as unknown as (v: string) => number)(axisName);
                const r = (radiusAxis[axisName]?.scale.range()[1] as number ?? 0) + labelGap;
                const x = cx + r * Math.sin(rad);
                const y = cy - r * Math.cos(rad);
                const sin = Math.sin(rad);
                const cos = Math.cos(rad);
                const anchor = sin > 0.1 ? "start" : sin < -0.1 ? "end" : "middle";
                // At the top: text above the point; at the bottom: below it.
                const dy = cos > 0.1 ? -4 : cos < -0.1 ? 12 : 4;
                const color = colors[i] ?? axisTextColor;
                return (
                    <text
                        key={axisName}
                        x={x}
                        y={y + dy}
                        textAnchor={anchor}
                        style={{ fill: color, fontSize: 12, fontWeight: 700 }}
                    >
                        <tspan style={{ fill: color }}>● </tspan>
                        {axisName}
                    </text>
                );
            })}
        </g>
    );
}

const radarChartSx = {
    "& .MuiRadarGrid-radial, & .MuiRadarGrid-divider": { stroke: gridColor },
    "& text": { fill: axisTextColor },
    "& .MuiRadarAxisHighlight-line": { stroke: axisTextColor },
} as const;

/**
 * Radar chart ("spider web"): N axes starting from the center, one
 * value per axis and per series, from 0 (center) to `max` (edge). Meant to
 * compare a profile across several dimensions, or one entity with N others
 * (e.g. how close a team is to each of the others).
 */
export const RadarChartLib: React.FC<RadarChartLibProps> = ({
                                                                axes,
                                                                series,
                                                                title,
                                                                subtitle,
                                                                height = 420,
                                                                loading = false,
                                                                emptyLabel,
                                                                className,
                                                                colorByLabel,
                                                                max = 100,
                                                                valueSuffix,
                                                                selectable = false,
                                                                defaultSelected,
                                                                maxSelected = 3,
                                                                selectLabel,
                                                                coloredAxes = false,
                                                                startAngle,
                                                                locale,
                                                            }) => {
    const labels = useLanaLabels().chart;
    const contextLocale = useLanaLocale();
    locale ??= contextLocale;
    selectLabel ??= labels.radarSelect;
    const colored = useMemo(
        () => withLabelColors(series, colorByLabel, defaultChartColors),
        [series, colorByLabel],
    );

    const ids = useMemo(() => colored.map((s) => s.id), [colored]);
    const [selected, setSelected] = useState<string[]>(() => initialRadarSelection(ids, defaultSelected, maxSelected));
    // Data reloaded (other series): fall back to a valid selection.
    const effectiveSelected = selected.some((id) => ids.includes(id))
        ? selected.filter((id) => ids.includes(id))
        : initialRadarSelection(ids, defaultSelected, maxSelected);

    const axisColors = useMemo(() => {
        if (!coloredAxes) return null;
        const byLabel = new Map(colored.map((s) => [s.label, s.color]));
        return axes.map((axisName) => byLabel.get(axisName) ?? safeColor(colorByLabel?.(axisName)));
    }, [coloredAxes, colored, axes, colorByLabel]);

    const displayed = selectable ? colored.filter((s) => effectiveSelected.includes(s.id)) : colored;
    const empty = axes.length < 3 || displayed.length === 0;

    const formatValue = (v: number | null) =>
        v == null ? "—" : `${v.toLocaleString(locale, { maximumFractionDigits: 1 })}${valueSuffix ? ` ${valueSuffix}` : ""}`;

    const legend = selectable ? (
        <div className="radar-chart-lib__selector" role="group" aria-label={selectLabel}>
            <span className="radar-chart-lib__selector-label">{selectLabel}</span>
            <div className="radar-chart-lib__chips">
                {colored.map((s) => {
                    const active = effectiveSelected.includes(s.id);
                    return (
                        <button
                            key={s.id}
                            type="button"
                            aria-pressed={active}
                            className={`radar-chart-lib__chip${active ? " radar-chart-lib__chip--active" : ""}`}
                            style={{ "--radar-chip-color": s.color } as React.CSSProperties}
                            onClick={() => setSelected(toggleRadarSelection(effectiveSelected, s.id, maxSelected))}
                        >
                            <span className="radar-chart-lib__chip-swatch" />
                            {s.label}
                        </button>
                    );
                })}
            </div>
        </div>
    ) : (
        <ChartLegendLib items={buildLegendItems(colored, defaultChartColors)} />
    );

    return (
        // The selection chips double as the legend: below the radar, outside its fixed height.
        <ChartContainerLib
            title={title}
            subtitle={subtitle}
            loading={loading}
            empty={empty}
            emptyLabel={emptyLabel}
            className={className}
            height={height}
            legend={legend}
        >
            <RadarChart
                height={height}
                radar={{
                    metrics: axes,
                    max,
                    startAngle,
                    // Colored labels: MUI's are emptied, ColoredMetricLabels redraws them.
                    ...(axisColors ? { labelFormatter: (name: string, { location }: { location: "tick" | "tooltip" }) => (location === "tick" ? "" : name) } : {}),
                }}
                series={displayed.map((s) => ({
                    id: s.id,
                    label: s.label,
                    data: s.data,
                    color: s.color,
                    fillArea: true,
                    valueFormatter: formatValue,
                }))}
                stripeColor={null}
                hideLegend
                slotProps={chartTooltipSlotProps}
                sx={radarChartSx}
            >
                {axisColors && <ColoredMetricLabels axes={axes} colors={axisColors} />}
            </RadarChart>
        </ChartContainerLib>
    );
};
