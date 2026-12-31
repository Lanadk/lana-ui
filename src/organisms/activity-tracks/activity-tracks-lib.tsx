"use client";

import React from "react";
import { useLanaLabels, useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { formatDay } from "@/_core/utils/format";
import { safeColor } from "@/_core/utils/safe-color";
import { activityBuckets, activityUnit, bucketStart } from "@/organisms/activity-tracks/activity-buckets";

export type ActivityPoint = {
    /** Day (YYYY-MM-DD). */
    date: string;
    value: number;
    /** Id of its category, when there are `categories`. */
    category?: string;
};

export type ActivityTrack = {
    id: string;
    label: string;
    /** Under the label: the total, in words. */
    detail?: string;
    points: ActivityPoint[];
};

export interface ActivityTracksLibProps {
    tracks: ActivityTrack[];
    /** First and last day of the axis (YYYY-MM-DD). */
    start: string;
    end: string;
    /** Colors of the bars, explained in a legend. */
    categories?: { id: string; label: string; color: string }[];
    /** Accessible name of the figure. */
    ariaLabel: string;
    className?: string;
}

/**
 * Several kinds of activity on the same time axis, one row each: shows when things
 * happened and what happened together. Bars add up per day, then per week or per month
 * when the period is long. Each row has its own scale: compare the dates, not the heights.
 */
export function ActivityTracksLib({ tracks, start, end, categories = [], ariaLabel, className }: Readonly<ActivityTracksLibProps>) {
    const labels = useLanaLabels().activityTracks;
    const locale = useLanaLocale();
    const unit = activityUnit(start, end);
    const buckets = activityBuckets(start, end, unit);
    if (buckets.length === 0) return null;

    const name = (bucket: string) => labels[unit](formatDay(bucket, locale));
    const colorOf = (id: string | undefined) => safeColor(categories.find((category) => category.id === id)?.color);

    return (
        <figure className={cn("activity-tracks-lib", className)} aria-label={ariaLabel}>
            {tracks.map((track) => {
                const columns = buckets.map((bucket) => {
                    const points = track.points.filter((point) => point.value > 0 && bucketStart(point.date, unit) === bucket);
                    return { bucket, points, total: points.reduce((sum, point) => sum + point.value, 0) };
                });
                const max = Math.max(...columns.map((column) => column.total), 1);
                const peak = columns.findIndex((column) => column.total === max);
                return (
                    <div key={track.id} className="activity-tracks-lib__track">
                        <p className="activity-tracks-lib__label">
                            {track.label} {track.detail && <span>{track.detail}</span>}
                        </p>
                        <ul className="activity-tracks-lib__bars" aria-label={track.label}>
                            {columns.map(({ bucket, points, total }, i) => total > 0 && (
                                <li
                                    key={bucket}
                                    className="activity-tracks-lib__column"
                                    style={{ left: `${(i / buckets.length) * 100}%`, width: `${100 / buckets.length}%` }}
                                    title={`${name(bucket)} : ${total.toLocaleString(locale)}`}
                                >
                                    <span className="sr-only">{name(bucket)} : {total.toLocaleString(locale)}</span>
                                    {i === peak && <span aria-hidden="true" className="activity-tracks-lib__peak">{total.toLocaleString(locale)}</span>}
                                    <span aria-hidden="true" className="activity-tracks-lib__stack" style={{ height: `${(total / max) * 100}%` }}>
                                        {points.map((point, n) => (
                                            <span key={n} style={{ flexGrow: point.value, backgroundColor: colorOf(point.category) }} />
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                );
            })}
            <p className="activity-tracks-lib__axis" aria-hidden="true">
                <span>{formatDay(start, locale)}</span>
                <span>{formatDay(end, locale)}</span>
            </p>
            {categories.length > 0 && (
                <figcaption>
                    <ul className="activity-tracks-lib__legend">
                        {categories.map((category) => (
                            <li key={category.id} style={{ "--activity-color": safeColor(category.color) } as React.CSSProperties}>{category.label}</li>
                        ))}
                    </ul>
                </figcaption>
            )}
        </figure>
    );
}
