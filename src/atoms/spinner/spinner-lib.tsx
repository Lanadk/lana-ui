"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export type SpinnerLibProps = {
    size?: number;
    className?: string;
    /** What is loading, read by screen readers (default: "Loading…"). */
    label?: string;
    /** To set when a visible text already says it: the spinner is then hidden from screen readers. */
    decorative?: boolean;
};

export const SpinnerLib: React.FC<SpinnerLibProps> = ({ size = 32, className, label, decorative = false }) => {
    const { loading } = useLanaLabels().common;
    return (
        <div
            {...(decorative ? { "aria-hidden": true } : { role: "status", "aria-label": label ?? loading })}
            className={cn("rounded-full border-2 border-main animate-spin", className)}
            style={{
                width: size,
                height: size,
                borderTopColor: "var(--lana-accent)",
            }}
        />
    );
};
