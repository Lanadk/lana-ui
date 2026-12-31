import React from "react";
import {BadgeLib, CustomProps, VariantProps} from "@/atoms/badge/badge-lib";
import { safeHref } from "@/_core/utils/safe-href";
import { cn } from "@/_core/utils/cn";

/** Optional links of a row: `href` on the label, `secondaryLink` shown below it. */
type SummaryListItemLinks = {
    href?: string;
    secondaryLink?: { label: string; href: string };
};

export type SummaryListItem =
    | ({ label: string; badge: VariantProps | CustomProps } & SummaryListItemLinks)
    | ({ label: string; value: string | number } & SummaryListItemLinks);

type SummaryListCardLibProps = {
    title?: string;
    items: SummaryListItem[];
    /** Link component of the application (routing without a reload): links then open in the same tab. */
    linkAs?: React.ElementType;
    className?: string;
};

export const SummaryListCardLib: React.FC<SummaryListCardLibProps> = ({title, items, linkAs, className}) => {
    const Anchor = linkAs ?? "a";
    const target = linkAs ? {} : { target: "_blank", rel: "noopener noreferrer" };
    return (
    <div className={cn("chart-lib border border-main rounded-lg bg-surface-2 p-5", className)}>
        {title && (
            <h3 className="text-xs font-bold uppercase tracking-wide text-subtitle-accent mb-4">
                {title}
            </h3>
        )}
        <div className="flex flex-col divide-y divide-main">
            {items.map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="flex flex-col gap-0.5">
                        {safeHref(item.href) ? (
                            <Anchor className="summary-list-card__link text-sm text-main" href={safeHref(item.href)} {...target}>
                                {item.label}
                            </Anchor>
                        ) : (
                            <span className="text-sm text-main">{item.label}</span>
                        )}
                        {item.secondaryLink && (
                            <a className="summary-list-card__link text-xs text-subtitle-accent" href={safeHref(item.secondaryLink.href)} target="_blank" rel="noopener noreferrer">
                                {item.secondaryLink.label}
                            </a>
                        )}
                    </span>
                    {"badge" in item
                        ? <BadgeLib {...item.badge} />
                        : <span className="text-sm font-medium text-main">{item.value}</span>
                    }
                </div>
            ))}
        </div>
    </div>
    );
};