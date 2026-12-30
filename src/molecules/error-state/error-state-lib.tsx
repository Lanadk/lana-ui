"use client";

import React from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { SpanLib } from "@/atoms/span/span-lib";
import { LANA_LABELS_EN } from "@/_core/i18n/lana-labels";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export const DEFAULT_ERROR_MESSAGE = LANA_LABELS_EN.errorState.message;

export type ErrorStateLibProps = {
    /** What could not be loaded (default: generic message). */
    message?: string;
    /** Retries the loading; without it, no button. */
    onRetry?: () => void;
    /** Button label (default "Retry"). */
    retryLabel?: string;
    className?: string;
};

/**
 * Inline loading error (section, list, header): message and "Retry"
 * button. Not to be confused with loading (SpinnerLib) or the empty state
 * ("No results"); for a whole page, see PageStateLib.
 */
export function ErrorStateLib({
    message,
    onRetry,
    retryLabel,
    className,
}: ErrorStateLibProps) {
    const labels = useLanaLabels().errorState;
    message ??= labels.message;
    retryLabel ??= labels.retry;
    return (
        <div
            role="alert"
            className={cn("flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-main bg-surface-2 p-8 text-center", className)}
        >
            <SpanLib className="text-subtitle-accent">{message}</SpanLib>
            {onRetry && <ButtonLib text={retryLabel} size="small" variant="tertiary" onClick={onRetry} />}
        </div>
    );
}
