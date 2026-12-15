"use client";

import React, { useRef, useState } from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { BadgeLib } from "@/atoms/badge/badge-lib";

export type ExpandableCardStat = {
    label: string;
    value: number | string;
};

/** Status color: "success" for a favorable outcome (e.g. an accepted proposal). */
export type ExpandableCardItemTone = "success" | "neutral";

export type ExpandableCardItem = {
    id: string;
    label: string;
    /** Group heading: consecutive items of the same group are gathered under a heading */
    group?: string;
    context?: string | null;
    status?: string | null;
    tone?: ExpandableCardItemTone;
    date?: string | null;
    summary?: string | null;
    href?: string;
};

export type ExpandableCardLibProps = {
    /** Card title */
    title: string;
    /** External link of the title (opened in a new tab) */
    href?: string;
    /** Secondary line (e.g. procedure type) */
    subtitle?: string | null;
    /** Highlighted roles (e.g. "Reviewer", "Author") */
    badges?: string[];
    /** Counters shown under the title */
    stats?: ExpandableCardStat[];
    /** Label of the expand button and of the list */
    itemsLabel: string;
    /** Message when the loaded details are empty */
    emptyLabel?: string;
    /** Loads the details on first expand */
    loadItems: () => Promise<ExpandableCardItem[]>;
    className?: string;
};

export const ExpandableCardLib: React.FC<ExpandableCardLibProps> = ({
    title,
    href,
    subtitle,
    badges = [],
    stats = [],
    itemsLabel,
    emptyLabel,
    loadItems,
    className,
}) => {
    const labels = useLanaLabels();
    emptyLabel ??= labels.expandableCard.empty;
    const [expanded, setExpanded] = useState(false);
    const [items, setItems] = useState<ExpandableCardItem[] | null>(null);
    const [failed, setFailed] = useState(false);
    // A single request in flight / succeeded: repeated clicks trigger nothing.
    const requested = useRef(false);

    const load = () => {
        requested.current = true;
        setFailed(false);
        loadItems()
            .then(setItems)
            .catch(() => {
                requested.current = false;
                setFailed(true);
            });
    };

    const toggle = () => {
        const next = !expanded;
        setExpanded(next);
        if (next && !requested.current) load();
    };

    return (
        <article className={cn("expandable-card-lib", className)} aria-label={title}>
            <header className="expandable-card-lib__header">
                {href ? (
                    <a className="expandable-card-lib__title" href={href} target="_blank" rel="noopener noreferrer">
                        {title}
                    </a>
                ) : (
                    <span className="expandable-card-lib__title">{title}</span>
                )}
                {subtitle && <span className="expandable-card-lib__subtitle">{subtitle}</span>}
                {badges.length > 0 && (
                    <div className="expandable-card-lib__badges">
                        {badges.map((badge) => (
                            <BadgeLib key={badge} text={badge} variant="primary" />
                        ))}
                    </div>
                )}
            </header>

            <div className="expandable-card-lib__footer">
                <dl className="expandable-card-lib__stats">
                    {stats.map((stat) => (
                        <div key={stat.label} className="expandable-card-lib__stat">
                            <dt>{stat.label}</dt>
                            <dd>{stat.value}</dd>
                        </div>
                    ))}
                </dl>
                <button type="button" className="expandable-card-lib__toggle" aria-expanded={expanded} onClick={toggle}>
                    {itemsLabel}
                </button>
            </div>

            {expanded && !items && !failed && <p className="expandable-card-lib__state">{labels.common.loading}</p>}

            {expanded && failed && (
                <p className="expandable-card-lib__state">
                    {labels.expandableCard.loadError}{" "}
                    <button type="button" className="expandable-card-lib__retry" onClick={load}>{labels.errorState.retry}</button>
                </p>
            )}

            {expanded && items?.length === 0 && <p className="expandable-card-lib__state">{emptyLabel}</p>}

            {expanded && items && items.length > 0 && groupItems(items).map(({ group, items: groupItemsList }, index) =>
                group ? (
                    <section
                        key={group}
                        role="group"
                        aria-label={`${group} (${groupItemsList.length})`}
                        className="expandable-card-lib__group"
                    >
                        <h4 className="expandable-card-lib__group-title">
                            {group} <span className="expandable-card-lib__group-count">({groupItemsList.length})</span>
                        </h4>
                        <ItemList items={groupItemsList} />
                    </section>
                ) : (
                    <ItemList key={`ungrouped-${index}`} items={groupItemsList} />
                )
            )}
        </article>
    );
};

/** Groups consecutive items sharing the same `group` (the received order is kept). */
function groupItems(items: ExpandableCardItem[]): { group: string | undefined; items: ExpandableCardItem[] }[] {
    const groups: { group: string | undefined; items: ExpandableCardItem[] }[] = [];
    for (const item of items) {
        const last = groups[groups.length - 1];
        if (last && last.group === item.group) last.items.push(item);
        else groups.push({ group: item.group, items: [item] });
    }
    return groups;
}

function ItemList({ items }: { items: ExpandableCardItem[] }) {
    return (
        <ul className="expandable-card-lib__items">
            {items.map((item) => (
                <li key={item.id} className="expandable-card-lib__item">
                    <div className="expandable-card-lib__item-head">
                        {item.href ? (
                            <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
                        ) : (
                            <span>{item.label}</span>
                        )}
                        {item.context && <span className="expandable-card-lib__item-context">{item.context}</span>}
                        {item.status && (
                            <span className={`expandable-card-lib__item-status expandable-card-lib__item-status--${item.tone ?? "neutral"}`}>
                                {item.status}
                            </span>
                        )}
                        {item.date && <span className="expandable-card-lib__item-date">{item.date}</span>}
                    </div>
                    {item.summary && <p className="expandable-card-lib__item-summary">{item.summary}</p>}
                </li>
            ))}
        </ul>
    );
}
