"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface SkeletonCardsLibProps {
    /** Number of placeholder cards. */
    count?: number;
    className?: string;
}

/** Greyed cards in place of a loading list. */
export function SkeletonCardsLib({ count = 3, className }: Readonly<SkeletonCardsLibProps>) {
    const label = useLanaLabels().common.loading;
    return (
        <div role="status" aria-label={label} className={cn("skeleton-cards-lib", className)}>
            {Array.from({ length: count }, (_, i) => <span key={i} className="skeleton-cards-lib__card" aria-hidden="true" />)}
        </div>
    );
}
