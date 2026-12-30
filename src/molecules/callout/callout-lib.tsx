"use client";

import React from "react";
import { Info, MessageSquareText, TriangleAlert } from "lucide-react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export type CalloutVariant = "note" | "info" | "warning";

const VARIANTS: Record<CalloutVariant, { color: string; Icon: typeof Info }> = {
    note: { color: "var(--lana-subtitle-accent)", Icon: MessageSquareText },
    info: { color: "var(--lana-ui-info)", Icon: Info },
    warning: { color: "var(--lana-ui-warning)", Icon: TriangleAlert },
};

export interface CalloutLibProps {
    /** `note` (neutral), `info` (blue), `warning` (orange). */
    variant?: CalloutVariant;
    /** Bold title; defaults to the variant's label ("Warning"…). */
    title?: string;
    children: React.ReactNode;
    className?: string;
}

/**
 * CalloutLib
 * Static "Note / Info / Warning" box to warn the reader
 * in the body of a page (a data limitation, an approximate computation) —
 * not a notification: nothing temporary or interactive (`role="note"`,
 * not `alert`, which would interrupt a screen reader on load).
 */
export const CalloutLib: React.FC<CalloutLibProps> = ({ variant = "info", title, children, className }) => {
    const { color, Icon } = VARIANTS[variant];
    const label = useLanaLabels().callout[variant];

    return (
        <aside
            role="note"
            aria-label={title ?? label}
            className={cn("callout-lib flex gap-3 rounded-lg border border-l-4 px-4 py-3 text-sm leading-relaxed", className)}
            style={{
                borderColor: "var(--lana-border-main)",
                borderLeftColor: color,
                backgroundColor: `color-mix(in srgb, ${color} 8%, var(--lana-surface-2))`,
                color: "var(--lana-foreground)",
            }}
        >
            {/* Box one text line high (1.625em = leading-relaxed, set
                on the callout): the icon is centered on the title line, whatever the font size. */}
            <span className="flex h-[1.625em] shrink-0 items-center" aria-hidden="true">
                <Icon className="h-4 w-4" style={{ color }} />
            </span>
            <div className="flex flex-col gap-1">
                <p className="m-0 font-semibold">{title ?? label}</p>
                <div className="flex flex-col gap-1">{children}</div>
            </div>
        </aside>
    );
};
