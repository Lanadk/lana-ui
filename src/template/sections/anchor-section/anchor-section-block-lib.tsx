import React from "react";
import { cn } from "@/_core/utils/cn";
import { LucideIcon } from "lucide-react";
import {IconType} from "react-icons";

type GridCols = 1 | 2 | 3 | 4;

interface AnchorSectionBlockProps {
    className?: string;
    /** Must match the id in the page's sections → navigation anchor */
    id: string;
    /** Section title */
    title: string;
    /** Description courte */
    description?: string;
    /** Lucide icon */
    icon: LucideIcon | IconType;
    /** Number of columns of the content grid (default: 2) */
    cols?: GridCols;
    /** Grid columns below 640 px (default: 1); with 2, wide-span children must take both columns. */
    mobileCols?: MobileCols;
    /** Charts, tables, etc. */
    children: React.ReactNode;
}

export const GRID_COLS_CLASS: Record<GridCols, string> = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
};

type MobileCols = 1 | 2;

/** Grid columns below 640 px: one by default, two for a grid of small blocks (2×2 KPIs). */
const GRID_COLS_MOBILE_2_CLASS: Record<GridCols, string> = {
    1: "grid-cols-1",
    2: "grid-cols-2 md:grid-cols-2",
    3: "grid-cols-2 md:grid-cols-2 xl:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-2 xl:grid-cols-4",
};

export function gridColsClass(cols: GridCols, mobileCols: MobileCols = 1): string {
    return mobileCols === 2 ? GRID_COLS_MOBILE_2_CLASS[cols] : GRID_COLS_CLASS[cols];
}

/**
 * AnchorSectionBlockLib
 * Reusable section block for sectioned pages.
 * Provides: HTML anchor, header (icon + title + description), responsive grid.
 * Children are self-contained chart/table/card components.
 */
export const AnchorSectionBlockLib: React.FC<AnchorSectionBlockProps> = ({ className,
                                                                                  id,
                                                                                  title,
                                                                                  description,
                                                                                  icon: Icon,
                                                                                  cols = 2,
                                                                                  mobileCols = 1,
                                                                                  children,
                                                                              }: AnchorSectionBlockProps) => {
    return (
        <section
            id={id}
            aria-labelledby={`section-title-${id}`}
            className={cn("scroll-mt-[var(--sticky-offset,2rem)]", className)}
        >
            {/* ── Header de section ── */}
            <div
                className="flex items-start gap-3 mb-5 pb-4 border-b border-main"
            >
                {/* Icon in an accent square */}
                <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "var(--lana-surface-3)" }}
                >
                    <Icon
                        className="w-4 h-4"
                        style={{ color: "var(--lana-accent)" }}
                    />
                </div>

                <div className="flex-1 min-w-0">
                    <h3
                        id={`section-title-${id}`}
                        className="font-bold leading-snug"
                        style={{ color: "var(--lana-foreground)" }}
                    >
                        {title}
                    </h3>
                    {description && (
                        <p
                            className="text-sm mt-0.5 leading-relaxed"
                            style={{ color: "var(--lana-subtitle-accent)" }}
                        >
                            {description}
                        </p>
                    )}
                </div>
            </div>

            {/* ── Content grid ── */}
            <div className={`grid ${gridColsClass(cols, mobileCols)} gap-4`}>
                {children}
            </div>
        </section>
    );
};