"use client";

import React from "react";
import { safeHref } from "@/_core/utils/safe-href";
import { formatDay } from "@/_core/utils/format";
import type { LanaLabels } from "@/_core/i18n/lana-labels";
import { useLanaLabels, useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

/** A period on a lane (YYYY-MM-DD dates; `end` null = ongoing, up to the end of the timeline). */
export type TimelinePeriod = {
    id: string;
    label: string;
    detail?: string | null;
    start: string;
    end: string | null;
    href?: string | null;
};

export type TimelineLane = {
    id: string;
    label: string;
    /** Color of the lane's periods (e.g. `var(--lana-chart-1)`). */
    color: string;
    periods: TimelinePeriod[];
};

export type TimelineEvent = {
    date: string;
    label: string;
};

export type TimelineLibProps = {
    /** Start and end of the axis (YYYY-MM-DD). */
    start: string;
    end: string;
    lanes: TimelineLane[];
    events?: TimelineEvent[];
    ariaLabel?: string;
    /** Locale of the displayed dates (default: the `LanaUIProvider` one). */
    locale?: string;
    className?: string;
};

const DAY_MS = 86_400_000;
/** Below this width (% of the axis), a period does not show its label. */
const NARROW_PERIOD_PCT = 4;
const toTime = (date: string) => Date.parse(`${date}T00:00:00Z`);

/** Position of a date on the axis, in % (clamped to [0, 100]). */
export function timelinePosition(date: string, start: string, end: string): number {
    const span = Math.max(toTime(end) - toTime(start), DAY_MS);
    return Math.min(100, Math.max(0, ((toTime(date) - toTime(start)) / span) * 100));
}

const yearOf = (date: string) => Number(/^(\d{4})-/.exec(date)?.[1]);
/** Above this number, the axis only shows one year out of several. */
const MAX_TICKS = 200;

/** January 1st of each year strictly inside the axis; none when a date is not valid. */
export function yearTicks(start: string, end: string): string[] {
    const first = yearOf(start) + 1;
    const count = yearOf(end) - first + 1;
    // NaN fails the comparison too.
    if (!(count > 0)) return [];
    // An "endless" date such as 9999-12-31 would otherwise draw thousands of ticks.
    const step = Math.ceil(count / MAX_TICKS);
    return Array.from({ length: Math.ceil(count / step) }, (_, i) => `${String(first + i * step).padStart(4, "0")}-01-01`);
}

/** Minimum gap (% of the axis) between two event markers on the same row. */
const MARKER_GAP_PCT = 3;

/**
 * Row of each event marker (sorted positions): a marker too close
 * to the previous one moves to the next row instead of overlapping it.
 */
export function eventMarkerRows(positions: number[], gap: number = MARKER_GAP_PCT): number[] {
    const lastByRow: number[] = [];
    return positions.map((p) => {
        let row = lastByRow.findIndex((last) => p - last >= gap);
        if (row === -1) row = lastByRow.length;
        lastByRow[row] = p;
        return row;
    });
}

const describe = (p: TimelinePeriod, day: (date: string) => string, l: LanaLabels["timeline"]) =>
    `${p.label}${p.detail ? ` (${p.detail})` : ""}, ${p.end ? l.between(day(p.start), day(p.end)) : l.since(day(p.start))}`;

/**
 * Timeline in parallel lanes, to time scale: each
 * lane aligns its periods on the same axis, which shows at a glance
 * what was in place on a given date. Each event is a numbered
 * marker above the axis, extended by a vertical line across the
 * lanes, and repeated (same number) in the legend. Scrolls horizontally
 * on small screens.
 */
export function TimelineLib({ start, end, lanes, events = [], ariaLabel, locale, className }: TimelineLibProps) {
    const l = useLanaLabels().timeline;
    const contextLocale = useLanaLocale();
    const pos = (date: string) => timelinePosition(date, start, end);
    const day = (date: string) => formatDay(date, locale ?? contextLocale);
    // Events numbered in chronological order: the same number on the timeline and in the legend.
    const sortedEvents = [...events].sort((a, b) => a.date.localeCompare(b.date));
    const markerRows = eventMarkerRows(sortedEvents.map((e) => pos(e.date)));
    const rowCount = markerRows.length ? Math.max(...markerRows) + 1 : 0;

    return (
        <figure className={cn("timeline-lib", className)} aria-label={ariaLabel ?? l.ariaLabel}>
            <div className="timeline-lib__scroll">
                <div className="timeline-lib__canvas">
                    {sortedEvents.length > 0 && (
                        <div className="timeline-lib__markers" aria-hidden="true" style={{ "--timeline-marker-rows": rowCount } as React.CSSProperties}>
                            {sortedEvents.map((e, i) => (
                                <span
                                    key={`${e.date}-${i}`}
                                    className="timeline-lib__marker"
                                    style={{ left: `${pos(e.date)}%`, "--timeline-marker-row": markerRows[i] } as React.CSSProperties}
                                    title={l.event(day(e.date), e.label)}
                                >
                                    {i + 1}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="timeline-lib__axis" aria-hidden="true">
                        {yearTicks(start, end).map((tick) => (
                            <span key={tick} className="timeline-lib__tick" style={{ left: `${pos(tick)}%` }}>{tick.slice(0, 4)}</span>
                        ))}
                    </div>

                    <div className="timeline-lib__body">
                        {lanes.map((lane) => (
                            <div key={lane.id} className="timeline-lib__lane">
                                <div className="timeline-lib__lane-label">{lane.label}</div>
                                <ol className="timeline-lib__track" aria-label={lane.label} style={{ "--timeline-color": safeColor(lane.color) } as React.CSSProperties}>
                                    {lane.periods.map((p) => {
                                        const left = pos(p.start);
                                        const width = Math.max(pos(p.end ?? end) - left, 0.4);
                                        // Period too short for its label: text hidden (no truncated "G…"),
                                        // kept for screen readers and in the tooltip.
                                        const content = <span className={width < NARROW_PERIOD_PCT ? "sr-only" : "timeline-lib__period-label"}>{p.label}</span>;
                                        return (
                                            <li key={p.id} className="timeline-lib__period" style={{ left: `${left}%`, width: `${width}%` }} title={describe(p, day, l)}>
                                                {safeHref(p.href)
                                                    ? <a href={safeHref(p.href)} aria-label={describe(p, day, l)}>{content}</a>
                                                    // A name on a plain `span` may be ignored: the text itself is there, hidden.
                                                    : <><span aria-hidden="true">{content}</span><span className="sr-only">{describe(p, day, l)}</span></>}
                                            </li>
                                        );
                                    })}
                                </ol>
                            </div>
                        ))}

                        <div className="timeline-lib__events" aria-hidden="true">
                            {/* Same row as the marker: the line reaches up to its bubble, whatever its row. */}
                            {sortedEvents.map((e, i) => (
                                <span
                                    key={`${e.date}-${i}`}
                                    className="timeline-lib__event-line"
                                    style={{ left: `${pos(e.date)}%`, "--timeline-marker-row": markerRows[i] } as React.CSSProperties}
                                    title={l.event(day(e.date), e.label)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {sortedEvents.length > 0 && (
                <figcaption>
                    <ol className="timeline-lib__legend">
                        {sortedEvents.map((e, i) => (
                            <li key={`${e.date}-${i}`}>
                                <span className="timeline-lib__marker timeline-lib__marker--legend" aria-hidden="true">{i + 1}</span>
                                <span><time dateTime={e.date} className="timeline-lib__legend-date">{day(e.date)}</time> {e.label}</span>
                            </li>
                        ))}
                    </ol>
                </figcaption>
            )}
        </figure>
    );
}
