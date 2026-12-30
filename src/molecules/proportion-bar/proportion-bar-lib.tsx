"use client";

import React from "react";
import { useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export type ProportionSegment = {
    id: string;
    label: string;
    value: number;
    /** Segment color (e.g. `var(--lana-chart-1)`). */
    color: string;
};

export type ProportionBarLibProps = {
    segments: ProportionSegment[];
    /** Sentence summing up what the bar breaks down (read by screen readers). */
    ariaLabel: string;
    /** How values are written (duration, amount…); defaults to the number in the library locale. */
    formatValue?: (value: number) => string;
    className?: string;
};

/**
 * Breakdown of a total in a single bar: each segment is as wide as its
 * share, and the legend gives label, value and percentage. More readable than a
 * table for a few categories (up to seven or eight).
 */
export function ProportionBarLib({ segments, ariaLabel, formatValue, className }: ProportionBarLibProps) {
    const locale = useLanaLocale();
    const PERCENT = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
    const total = segments.reduce((sum, s) => sum + s.value, 0);
    const visible = segments.filter((s) => s.value > 0);
    const format = formatValue ?? ((value: number) => value.toLocaleString(locale));
    if (total === 0) return null;

    return (
        <figure className={cn("proportion-bar-lib", className)} aria-label={ariaLabel}>
            <div className="proportion-bar-lib__bar" aria-hidden="true">
                {visible.map((s) => (
                    <span
                        key={s.id}
                        className="proportion-bar-lib__segment"
                        style={{ flexGrow: s.value, backgroundColor: safeColor(s.color) }}
                        title={`${s.label} : ${format(s.value)} (${PERCENT.format(s.value / total)})`}
                    />
                ))}
            </div>
            <ul className="proportion-bar-lib__legend">
                {visible.map((s) => (
                    <li key={s.id} className="proportion-bar-lib__item">
                        <span className="proportion-bar-lib__figures">
                            <span className="proportion-bar-lib__dot" style={{ backgroundColor: safeColor(s.color) }} aria-hidden="true" />
                            <span className="proportion-bar-lib__value">{format(s.value)}</span>
                            <span className="proportion-bar-lib__percent">{PERCENT.format(s.value / total)}</span>
                        </span>
                        <span className="proportion-bar-lib__label">{s.label}</span>
                    </li>
                ))}
            </ul>
        </figure>
    );
}
