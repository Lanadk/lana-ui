import { safeColor } from "@/_core/utils/safe-color";

/**
 * Color specific to a label (category, series, axis): the consumer
 * provides its own color table. `undefined` = default palette.
 */
export type ChartColorByLabel = (label: string) => string | undefined;

/**
 * Color of each item: its forced color, otherwise its label's color,
 * otherwise the palette in item order (like `colors` passed to the MUI chart).
 */
export function withLabelColors<T extends { label: string; color?: string }>(
    items: T[],
    colorByLabel: ChartColorByLabel | undefined,
    palette: readonly string[],
): Array<T & { color: string }> {
    return items.map((item, i) => ({
        ...item,
        color: safeColor(item.color) ?? safeColor(colorByLabel?.(item.label)) ?? palette[i % palette.length] ?? "",
    }));
}
