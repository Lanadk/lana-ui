"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export type InfoTipLibProps = {
    /** Bubble content (definition, explanation…). */
    children: React.ReactNode;
    /** Text shown before the icon; absent: the icon alone. */
    label?: React.ReactNode;
    /** Accessible name of the button; by default "More information", or "Definition: …" when `subject` is given. */
    ariaLabel?: string;
    /** What the bubble explains (e.g. "Treasury"), for the button's accessible name. */
    subject?: string;
    /** Anchor side of the bubble: `start` (overflows to the right) or `end` (overflows to the left). */
    align?: "start" | "end";
    className?: string;
};

/**
 * "i" icon that opens an info bubble on click (or Enter / Space).
 * The bubble closes on a second click, with Escape (focus returns to the button) or
 * by clicking elsewhere. The content is free: text, link, list…
 */
export function InfoTipLib({ children, label, ariaLabel, subject, align = "start", className }: InfoTipLibProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLSpanElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const bubbleId = useId();

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    const l = useLanaLabels().infoTip;
    const name = ariaLabel ?? (subject ? l.ariaLabel(subject) : l.moreInfo);

    return (
        <span ref={rootRef} className={cn("info-tip-lib", className)}>
            {label !== undefined && <span className="info-tip-lib__label">{label}</span>}
            <button
                ref={buttonRef}
                type="button"
                className="info-tip-lib__button"
                aria-label={name}
                aria-expanded={open}
                aria-controls={open ? bubbleId : undefined}
                onClick={() => setOpen((o) => !o)}
            >
                <Info size={14} aria-hidden="true" />
            </button>
            {open && (
                <span id={bubbleId} role="note" className={`info-tip-lib__bubble info-tip-lib__bubble--${align}`}>
                    {children}
                </span>
            )}
        </span>
    );
}
