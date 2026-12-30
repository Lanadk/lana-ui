"use client";

import React from "react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export type ChartLegendItem = {
    /** Series id, required for a clickable legend (otherwise the label). */
    id?: string;
    label: string;
    color: string;
};

interface ChartLegendLibProps {
    items: ChartLegendItem[];
    /**
     * Clickable legend: series picked by the reader (empty = all shown)
     * and item toggle. Without `onToggle`, a plain legend.
     */
    selected?: string[];
    onToggle?: (id: string) => void;
    onReset?: () => void;
    className?: string;
}

/**
 * HTML (not SVG) legend for polar charts (Donut/Pie) — replaces the
 * built-in `@mui/x-charts` legend, which reserves a fixed height/width
 * regardless of the item count: with many labels (~25 items), the
 * SVG and its legend overflowed
 * `.chart-lib__body` instead of adapting. Here, plain HTML flexbox
 * (`flex-wrap`) that pushes the card height instead of overflowing —
 * see `.chart-legend-lib` in chart-legend-lib.css.
 */
export const ChartLegendLib: React.FC<ChartLegendLibProps> = ({ items, selected = [], onToggle, onReset, className }) => {
    const labels = useLanaLabels().chart;
    if (items.length === 0) return null;

    if (!onToggle) {
        return (
            <div className={cn("chart-legend-lib", className)}>
                {items.map((item, i) => (
                    <div className="chart-legend-lib__item" key={`${item.label}-${i}`}>
                        <span className="chart-legend-lib__swatch" style={{ backgroundColor: safeColor(item.color) }} />
                        <span className="chart-legend-lib__label">{item.label}</span>
                    </div>
                ))}
            </div>
        );
    }

    const filtering = selected.length > 0;
    return (
        <div className={cn("chart-legend-lib", className)} role="group" aria-label={labels.legendGroup}>
            {items.map((item, i) => {
                const id = item.id ?? item.label;
                const isPicked = selected.includes(id);
                return (
                    <button
                        type="button"
                        key={`${id}-${i}`}
                        aria-pressed={isPicked}
                        className={`chart-legend-lib__item chart-legend-lib__item--toggle${filtering && !isPicked ? " chart-legend-lib__item--off" : ""}`}
                        onClick={() => onToggle(id)}
                    >
                        <span className="chart-legend-lib__swatch" style={{ backgroundColor: safeColor(item.color) }} />
                        <span className="chart-legend-lib__label">{item.label}</span>
                    </button>
                );
            })}
            {filtering && onReset && (
                <BareButtonLib className="chart-legend-lib__reset" onClick={onReset}>
                    {labels.showAll}
                </BareButtonLib>
            )}
        </div>
    );
};

/** Adds or removes `id` from the picked series. */
export function toggleLegendSelection(selected: string[], id: string): string[] {
    return selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
}

/**
 * Resolves each item's color the way `@mui/x-charts` does
 * internally, so the custom legend stays aligned with the colors
 * actually drawn in the donut/pie — an item carrying its own color
 * keeps it, the others cycle through the palette in item order, exactly
 * like `colors={defaultChartColors}` passed to the MUI chart.
 */
export function buildLegendItems<T extends { label: string; color?: string; id?: string | number }>(
    items: T[],
    defaultColors: readonly string[]
): ChartLegendItem[] {
    return items.map((item, i) => ({
        ...(item.id !== undefined ? { id: String(item.id) } : {}),
        label: item.label,
        color: item.color ?? defaultColors[i % defaultColors.length] ?? "",
    }));
}
