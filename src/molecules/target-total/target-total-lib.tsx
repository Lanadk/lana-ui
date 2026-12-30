"use client";

import React, { useId } from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { useLanaLabels, useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { formatNumber } from "@/_core/utils/format";
import { cn } from "@/_core/utils/cn";

export interface TargetTotalLibProps {
    /** Current total of the setting. */
    total: number;
    /** Total to reach to be able to validate (default: 100). */
    target?: number;
    /** Total formatting (default: "100%", as written in the provider's locale). */
    formatTotal?: (n: number) => string;
    /** Formatting of the gap to the target total (default: "3 points"). */
    formatGap?: (n: number) => string;
    /** Why validation is blocked, shown until the total is reached. */
    hint: string;
    /** Setting changed: shows Cancel and the validation button. */
    dirty: boolean;
    applyLabel: string;
    onApply: () => void;
    onCancel: () => void;
    cancelLabel?: string;
    className?: string;
}


/**
 * TargetTotalLib
 * Total of a setting that must be exact (weights adding up to 100%):
 * states the gap ("2 points too many", "1 point missing") and blocks
 * validation until it is zero. Cancel and Validate only appear
 * once the setting is changed.
 */
export function TargetTotalLib({
    total,
    target = 100,
    formatTotal,
    formatGap,
    hint,
    dirty,
    applyLabel,
    onApply,
    onCancel,
    cancelLabel,
    className,
}: TargetTotalLibProps) {
    const id = useId();
    const labels = useLanaLabels();
    const locale = useLanaLocale();
    const l = labels.targetTotal;
    const num = (n: number) => formatNumber(n, { max: 1, locale });
    formatTotal ??= (n) => (n / 100).toLocaleString(locale, { style: "percent", maximumFractionDigits: 1 });
    formatGap ??= (n) => l.points(num(n), n);
    cancelLabel ??= labels.common.cancel;
    const delta = Math.round((total - target) * 10) / 10;

    return (
        <div className={cn("target-total", delta !== 0 && "target-total--off", className)}>
            <p id={id} aria-live="polite">
                <span className="target-total__value">{l.total(formatTotal(total))}</span>
                {delta > 0 && <span>{l.excess(formatGap(delta))}</span>}
                {delta < 0 && <span>{l.missing(formatGap(-delta))}</span>}
                {delta !== 0 && <span className="target-total__text">{hint}</span>}
            </p>
            {dirty && (
                <div className="target-total__actions">
                    <ButtonLib text={cancelLabel} variant="secondary" size="small" onClick={onCancel} />
                    <ButtonLib text={applyLabel} variant="primary" size="small" disabled={delta !== 0} ariaDescribedBy={id} onClick={onApply} />
                </div>
            )}
        </div>
    );
}
