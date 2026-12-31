"use client";

import React from "react";
import { useOverflowsX } from "@/_core/hooks/use-overflows-x";
import { useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";
import { safeHref } from "@/_core/utils/safe-href";

export type BarTableColumn = {
    id: string;
    label: string;
    /** Color of its bars (default: the accent). */
    color?: string;
    /** Link on its total: where to find what it counts. */
    totalHref?: string;
};

export type BarTableRow = {
    id: string;
    label: string;
    /** Under the label: a date, a place. */
    detail?: string;
    /** By column id. A missing value is written as a dash: it does not apply. */
    values: Record<string, { value: number; note?: string; href?: string } | undefined>;
};

export interface BarTableLibProps {
    columns: BarTableColumn[];
    rows: BarTableRow[];
    /** Header of the first column. */
    rowHeader: string;
    /** Label of a last row adding up each column. Leave out when a sum makes no sense. */
    totalLabel?: string;
    /** Link component of the application (routing without a reload); defaults to `<a>`. */
    linkAs?: React.ElementType;
    /** Accessible name of the table. */
    ariaLabel: string;
    className?: string;
}

/**
 * Every figure in writing, with a bar to spot the largest ones. A bar compares a value
 * with the others of its column, never with another column.
 */
export function BarTableLib({ columns, rows, rowHeader, totalLabel, linkAs: Anchor = "a", ariaLabel, className }: Readonly<BarTableLibProps>) {
    const locale = useLanaLocale();
    const [scroller, overflows] = useOverflowsX();
    const valuesOf = (id: string) => rows.map((row) => row.values[id]?.value ?? 0);

    const renderValue = (value: number, href: string | undefined, context: string) => {
        const text = value.toLocaleString(locale);
        const target = safeHref(href);
        // A bare figure says nothing in a list of links.
        return target
            ? <Anchor href={target} className="bar-table-lib__value" aria-label={`${text}, ${context}`}>{text}</Anchor>
            : <span className="bar-table-lib__value">{text}</span>;
    };

    return (
        <div
            ref={scroller}
            className={cn("bar-table-lib", className)}
            // A keyboard only scrolls an area that takes focus.
            {...(overflows ? { tabIndex: 0, role: "region", "aria-label": ariaLabel } : {})}
        >
            <table className="bar-table-lib__table" aria-label={ariaLabel}>
                <thead>
                    <tr>
                        <th scope="col">{rowHeader}</th>
                        {columns.map((column) => <th key={column.id} scope="col">{column.label}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.id}>
                            <th scope="row">
                                {row.label}
                                {row.detail && <span className="bar-table-lib__detail">{row.detail}</span>}
                            </th>
                            {columns.map((column) => {
                                const cell = row.values[column.id];
                                if (!cell) return <td key={column.id} className="bar-table-lib__none">–</td>;
                                const share = cell.value / Math.max(...valuesOf(column.id), 1);
                                return (
                                    <td key={column.id}>
                                        {renderValue(cell.value, cell.href, `${column.label}, ${row.label}`)}
                                        <span
                                            className="bar-table-lib__bar"
                                            aria-hidden="true"
                                            style={{ width: `${share * 100}%`, background: safeColor(column.color) }}
                                        />
                                        {cell.note && <span className="bar-table-lib__detail">{cell.note}</span>}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
                {totalLabel && (
                    <tfoot>
                        <tr>
                            <th scope="row">{totalLabel}</th>
                            {columns.map((column) => (
                                <td key={column.id}>
                                    {renderValue(valuesOf(column.id).reduce((sum, value) => sum + value, 0), column.totalHref, `${column.label}, ${totalLabel}`)}
                                </td>
                            ))}
                        </tr>
                    </tfoot>
                )}
            </table>
        </div>
    );
}
