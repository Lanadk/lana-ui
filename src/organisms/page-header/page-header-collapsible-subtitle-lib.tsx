"use client";

import React, { useId, useState } from "react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { useExceedsLines } from "@/_core/hooks/use-exceeds-lines";

type Props = {
    children: React.ReactNode;
    /** Content revealed with the expanded subtitle, on phones only (the page shows it elsewhere from `sm` on). */
    more?: React.ReactNode;
};

/** Subtitle clamped to two lines on phones, with "Read more"; whole from `sm` on. */
export function PageHeaderCollapsibleSubtitleLib({ children, more }: Props) {
    const [expanded, setExpanded] = useState(false);
    const id = useId();
    const [textRef, exceeds] = useExceedsLines(2);
    const labels = useLanaLabels().pageHeader;

    return (
        <>
            <div id={id}>
                <p ref={textRef} className={`page-header-lib__subtitle mt-2 ${expanded ? "" : "line-clamp-2 sm:line-clamp-none"}`}>
                    {children}
                </p>
                {expanded && more && <div className="mt-3 sm:hidden">{more}</div>}
            </div>
            {(exceeds || more) && (
                <BareButtonLib
                    className="page-header-lib__more sm:hidden"
                    aria-expanded={expanded}
                    aria-controls={id}
                    onClick={() => setExpanded((value) => !value)}
                >
                    {expanded ? labels.readLess : labels.readMore}
                </BareButtonLib>
            )}
        </>
    );
}

/** @deprecated Renamed `PageHeaderCollapsibleSubtitleLib`. */
export const PageHeaderCollapsibleSubtitle = PageHeaderCollapsibleSubtitleLib;
