"use client";

import React from "react";
import { SpanLib } from "@/atoms/span/span-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { useOverflowsX } from "@/_core/hooks/use-overflows-x";
import { cn } from "@/_core/utils/cn";

export type ColumnDef<T> = {
    id: string;
    header: React.ReactNode;
    cell: (row: T) => React.ReactNode;
    align?: "left" | "center" | "right";
    /** Fixed width; columns without a width share the remaining space equally. */
    width?: string | number;
};

type TableLibProps<T> = {
    rows: T[];
    columns: ColumnDef<T>[];
    getRowKeyAction: (row: T) => string;

    loading?: boolean;
    emptyLabel?: string;
    /** Alternate rows on a contrasted background (striping), for long tables. */
    striped?: boolean;
    /** Key (`getRowKeyAction`) of the highlighted row (e.g. the entity the user came from), marked `aria-current`. */
    highlightedRowKey?: string | null;
    /**
     * Rendering on small screens (< 640px): `cards` (default) stacks each row as a “label: value” card,
     * `scroll` keeps the table and scrolls it horizontally.
     */
    mobileLayout?: "cards" | "scroll";
    /** Name of the table for screen readers (e.g. "Orders"). */
    ariaLabel?: string;
    className?: string;
};

function hasHeaderLabel(header: React.ReactNode): boolean {
    return header !== null && header !== undefined && header !== false && header !== "";
}

/** Floor width of a column without `width`: below it, the table scrolls instead of squashing its content. */
export const MIN_FLEX_COLUMN_WIDTH = 120;

/**
 * Minimum table width: the fixed-width columns (number or `px`) plus the floor
 * of each free column. A width in another unit counts as a free column.
 */
export function tableMinWidth(columns: ReadonlyArray<Pick<ColumnDef<unknown>, "width">>): number {
    return columns.reduce((total, c) => {
        if (typeof c.width === "number") return total + c.width;
        if (typeof c.width === "string" && /^\d+(\.\d+)?px$/.test(c.width.trim())) return total + parseFloat(c.width);
        return total + MIN_FLEX_COLUMN_WIDTH;
    }, 0);
}

export function TableLib<T>({
                                rows,
                                columns,
                                getRowKeyAction,
                                loading = false,
                                emptyLabel,
                                striped = false,
                                highlightedRowKey = null,
                                mobileLayout = "cards",
                                ariaLabel,
                                className,
                            }: TableLibProps<T>) {
    const labels = useLanaLabels();
    const [wrapRef, scrolls] = useOverflowsX();
    const tableStyle = { "--table-lib-min-width": `${tableMinWidth(columns)}px` } as React.CSSProperties;
    return (
        <div
            className={cn(
                "table-lib",
                striped && "table-lib--striped",
                mobileLayout === "cards" && "table-lib--mobile-cards",
                className,
            )}
        >
            {/* Wider than its frame: focusable, so that the arrow keys can scroll it. */}
            <div
                ref={wrapRef}
                className="table-lib__wrap"
                {...(scrolls ? { tabIndex: 0, role: "region", "aria-label": ariaLabel ?? labels.table.region } : {})}
            >
                <table aria-label={ariaLabel} className="table-lib__table" style={tableStyle}>
                    <colgroup>
                        {columns.map((c) => <col key={c.id} style={{ width: c.width }} />)}
                    </colgroup>
                    <thead className="table-lib__thead">
                    <tr className="table-lib__tr">
                        {columns.map((c) => (
                            <th
                                key={c.id}
                                scope="col"
                                className="table-lib__th"
                                style={{ textAlign: c.align ?? "center" }}
                            >
                                {c.header}
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody className="table-lib__tbody">
                    {loading ? (
                        <tr className="table-lib__tr">
                            <td className="table-lib__td" colSpan={columns.length}>
                                <div className="table-lib__td-value"><SpanLib>{labels.common.loading}</SpanLib></div>
                            </td>
                        </tr>
                    ) : rows.length === 0 ? (
                        <tr className="table-lib__tr">
                            <td className="table-lib__td" colSpan={columns.length}>
                                <div className="table-lib__td-value"><SpanLib>{emptyLabel ?? labels.table.empty}</SpanLib></div>
                            </td>
                        </tr>
                    ) : (
                        rows.map((row) => {
                            const key = getRowKeyAction(row);
                            const highlighted = highlightedRowKey !== null && key === highlightedRowKey;
                            return (
                            <tr
                                key={key}
                                className={highlighted ? "table-lib__tr table-lib__tr--highlight" : "table-lib__tr"}
                                aria-current={highlighted || undefined}
                            >
                                {columns.map((c) => (
                                    <td
                                        key={c.id}
                                        className="table-lib__td"
                                        style={{ textAlign: c.align ?? "center" }}
                                    >
                                        {/* Label only shown in card mode, where the header is hidden */}
                                        {hasHeaderLabel(c.header) && (
                                            <span className="table-lib__td-label">{c.header}</span>
                                        )}
                                        <div className="table-lib__td-value">{c.cell(row)}</div>
                                    </td>
                                ))}
                            </tr>
                            );
                        })
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}