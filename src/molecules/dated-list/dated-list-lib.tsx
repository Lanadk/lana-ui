"use client";

import React from "react";
import { useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { dayParts } from "@/_core/utils/format";

export type DatedListItem = {
    id: string;
    /** Day of the event (YYYY-MM-DD). */
    date: string;
    title: string;
    description?: React.ReactNode;
    /** Color of the dot (default: `accent`). */
    tone?: "accent" | "success" | "warning" | "danger" | "muted";
    /** Below the description: links, a card, figures. */
    children?: React.ReactNode;
};

export interface DatedListLibProps {
    /** Events in the order to show them. */
    items: DatedListItem[];
    /** Level of the titles, to follow the heading above the list. */
    headingLevel?: 2 | 3 | 4;
    className?: string;
}

/** What happened, one event under the other, each next to its day. The year is written when it changes. */
export function DatedListLib({ items, headingLevel = 3, className }: Readonly<DatedListLibProps>) {
    const locale = useLanaLocale();
    const Heading = `h${headingLevel}` as const;
    return (
        <ol className={cn("dated-list-lib", className)}>
            {items.map((item, i) => {
                const parts = dayParts(item.date, locale);
                const newYear = item.date.slice(0, 4) !== items[i - 1]?.date.slice(0, 4);
                return (
                    <li key={item.id} className={cn("dated-list-lib__item", item.tone && `dated-list-lib__item--${item.tone}`)}>
                        <time dateTime={item.date} className="dated-list-lib__date">
                            <span className="dated-list-lib__day">{parts.day}</span> <span>{parts.month}</span>
                            {newYear && <> <span>{parts.year}</span></>}
                        </time>
                        <div className="dated-list-lib__event">
                            <Heading className="dated-list-lib__title">{item.title}</Heading>
                            {item.description && <div className="dated-list-lib__description">{item.description}</div>}
                            {item.children}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
