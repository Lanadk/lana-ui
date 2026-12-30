"use client";

import React from "react";
import { ChevronLeft } from "lucide-react";
import { safeHref } from "@/_core/utils/safe-href";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface BackLinkLibProps {
    /** Link destination. To navigate without a reload, the page intercepts `onClick`. */
    href: string;
    /** Name of the place the link leads to. */
    label: string;
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
    className?: string;
}

/** Back link: chevron and name of the destination. */
export function BackLinkLib({ href, label, onClick, className }: BackLinkLibProps) {
    const labels = useLanaLabels();
    return (
        <a href={safeHref(href) ?? "#"} onClick={onClick} aria-label={labels.backLink.ariaLabel(label)} className={cn("back-link-lib", className)}>
            <ChevronLeft aria-hidden className="size-5 shrink-0" />
            <span className="truncate">{label}</span>
        </a>
    );
}