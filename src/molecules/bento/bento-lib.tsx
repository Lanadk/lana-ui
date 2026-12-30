import React from "react";
import { safeHref } from "@/_core/utils/safe-href";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export type BentoGridLibProps = {
    children: React.ReactNode;
    /** Columns on a large screen (2 at medium width, 1 on mobile). */
    columns?: 2 | 3 | 4;
    /** Minimum row height, in px. */
    rowMinHeight?: number;
    /**
     * Fills its container's height: rows stretch in equal parts
     * (never below `rowMinHeight`). The parent must provide a height
     * (e.g. flex: 1 in a fixed-height flex column).
     */
    fill?: boolean;
    /**
     * Columns on mobile (grid < 520px). 2: single-column tiles become
     * half width, wider ones full width, shorter rows
     * (less wasted space than one tile per line).
     */
    mobileColumns?: 1 | 2;
    className?: string;
    ariaLabel?: string;
};

/**
 * "Bento" grid: tiles of various sizes (see `BentoTileLib`),
 * placed in order and packed (`dense`). Responsive on the grid's ACTUAL
 * width (container query): `columns` columns, then 2, then 1; tiles
 * wider than the grid are clamped to its width.
 */
export function BentoGridLib({ children, columns = 4, rowMinHeight = 210, fill = false, mobileColumns = 1, className, ariaLabel }: BentoGridLibProps) {
    return (
        <div
            className={cn("bento-lib", fill && "bento-lib--fill", mobileColumns === 2 && "bento-lib--mobile-2", className)}
            aria-label={ariaLabel}
        >
            <div
                className="bento-lib__grid"
                style={{ "--bento-columns": columns, "--bento-row": `${rowMinHeight}px` } as React.CSSProperties}
            >
                {children}
            </div>
        </div>
    );
}

export type BentoTileLibProps = {
    children?: React.ReactNode;
    /** Width in columns. */
    colSpan?: 1 | 2 | 3 | 4;
    /** Height in rows. */
    rowSpan?: 1 | 2;
    /** Clickable tile: a link (lift and arrow on hover). */
    href?: string;
    /**
     * `glass`: translucent glass (the background shows through); `solid`: plain,
     * opaque background; `accent`: full color (call to action).
     */
    variant?: "glass" | "solid" | "accent";
    /**
     * Tile color (a design-system CSS variable, e.g. `var(--lana-chart-3)`):
     * halo in the corner, tinted border and shadow on hover. Exposed to children
     * as `--bento-tile-color` (icon, figure…).
     */
    color?: string;
    /**
     * Ink matching `color`, readable on the tile and on a background tinted with
     * `color` (icon in its chip, figure, plate), exposed as
     * `--bento-tile-ink`. Useful when `color` is too light for text.
     */
    ink?: string;
    /** Loading: empty tile in the same place, with an animated shimmer. */
    loading?: boolean;
    className?: string;
    style?: React.CSSProperties;
};

/** A tile of `BentoGridLib`. */
export function BentoTileLib({
    children,
    colSpan = 1,
    rowSpan = 1,
    href,
    variant = "glass",
    color: requestedColor,
    ink: requestedInk,
    loading = false,
    className,
    style,
}: BentoTileLibProps) {
    const color = safeColor(requestedColor);
    const ink = safeColor(requestedInk);
    const classes = `bento-tile bento-tile--${variant} bento-tile--c${colSpan} bento-tile--r${rowSpan}${color ? " bento-tile--tinted" : ""}${loading ? " is-loading" : ""} ${className}`;
    const styles = color
        ? ({ ...style, "--bento-tile-color": color, ...(ink ? { "--bento-tile-ink": ink } : {}) } as React.CSSProperties)
        : style;

    if (loading) return <div className={classes} style={styles} aria-hidden="true" />;
    const link = safeHref(href);
    if (link) return <a href={link} className={`${classes} bento-tile--link`} style={styles}>{children}</a>;
    return <div className={classes} style={styles}>{children}</div>;
}
