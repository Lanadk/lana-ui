"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface StepperLibProps {
    /** Current step, starting at 0. */
    index: number;
    total: number;
    onChange: (index: number) => void;
    className?: string;
}

export function StepperLib({ index, total, onChange, className }: Readonly<StepperLibProps>) {
    const labels = useLanaLabels().stepper;
    const button = "flex h-11 w-16 items-center justify-center rounded-lg border border-main bg-surface-2 disabled:opacity-30";
    return (
        <div className={cn("flex flex-col gap-3", className)}>
            <div className="flex items-center justify-between gap-2">
                <BareButtonLib aria-label={labels.previous} disabled={index === 0} onClick={() => onChange(index - 1)} className={button}><ChevronLeft aria-hidden="true" className="h-5 w-5" /></BareButtonLib>
                <p aria-live="polite" className="text-sm font-semibold">{labels.position(index + 1, total)}</p>
                <BareButtonLib aria-label={labels.next} disabled={index === total - 1} onClick={() => onChange(index + 1)} className={button}><ChevronRight aria-hidden="true" className="h-5 w-5" /></BareButtonLib>
            </div>
            <div aria-hidden="true" className="flex gap-1">
                {Array.from({ length: total }, (_, i) => <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors", i <= index ? "bg-[var(--lana-chart-1)]" : "bg-surface-3")} />)}
            </div>
        </div>
    );
}
