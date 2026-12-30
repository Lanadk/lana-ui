"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

type ComingSoonLibProps = {
    /** Label shown over the blurred content (default: "Coming soon"). */
    label?: string;
    /** Blur strength, in px (default: 6). E.g. 2 = light, the content can be guessed. */
    blur?: number;
    /** Preview of the upcoming content: blurred, neither readable nor clickable. */
    children: React.ReactNode;
    className?: string;
};

/**
 * Upcoming content: its preview is blurred under a "Coming
 * soon" label. The preview is removed from the accessibility tree and from keyboard
 * navigation (`inert`): only the label is read.
 */
export const ComingSoonLib: React.FC<ComingSoonLibProps> = ({ label, blur, children, className }) => {
    const defaultLabel = useLanaLabels().comingSoon;
    return (
    <div
        className={cn("coming-soon", className)}
        style={blur != null ? ({ "--coming-soon-blur": `${blur}px` } as React.CSSProperties) : undefined}
    >
        <div className="coming-soon__preview" aria-hidden="true" inert>
            {children}
        </div>
        <div className="coming-soon__veil">
            <span className="coming-soon__mention" role="status">{label ?? defaultLabel}</span>
        </div>
    </div>
    );
};
