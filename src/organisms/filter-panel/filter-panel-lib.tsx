"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { ButtonLib } from "@/atoms/button/button-lib";
import { MEDIA_QUERIES } from "@/_core/hooks/use-breakpoint";
import { useMediaQuery } from "@/_core/hooks/use-media-query";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

type FilterPanelLibProps = {
    /** The filters: laid out in the page from `sm`, in the panel below it. */
    children: React.ReactNode;
    /** Number of filters that differ from their default value, shown on the button. */
    activeCount: number;
    /** Text of the button that closes the panel, e.g. "See the 1,284 results". */
    resultLabel?: string;
    /** Resets the filters to their default value; button shown only when filters are active. */
    onReset?: () => void;
    title?: string;
    className?: string;
};

/**
 * On phones, a "Filter (n)" button opens the filters in a panel sliding up from the bottom.
 * From `sm`, the component steps aside (`display: contents`): the filters remain
 * elements of the parent's layout (grid, flex), as if placed there directly.
 * The choice is made in CSS, with a single copy of the filters: no jump on load,
 * and the filters' state survives switching from one breakpoint to another.
 */
export function FilterPanelLib({
                                   children,
                                   activeCount,
                                   resultLabel,
                                   onReset,
                                   title,
                                   className,
                               }: FilterPanelLibProps) {
    const labels = useLanaLabels();
    const [open, setOpen] = useState(false);
    const atLeastSm = useMediaQuery(MEDIA_QUERIES.sm);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const sheetRef = useRef<HTMLDivElement>(null);
    const panelId = useId();
    const titleId = useId();

    // From the `sm` width on, there is no panel anymore: it must not stay open nor lock scrolling.
    if (open && atLeastSm) setOpen(false);

    const close = () => {
        setOpen(false);
        triggerRef.current?.focus();
    };

    useEffect(() => {
        if (!open) return;
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = "hidden";
        sheetRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
        return () => {
            root.style.overflow = previousOverflow;
        };
    }, [open]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (!open) return;
        if (event.key === "Escape") {
            event.stopPropagation();
            close();
            return;
        }
        if (event.key !== "Tab" || !sheetRef.current) return;
        const focusables = Array.from(sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    return (
        <>
            <ButtonLib
                ref={triggerRef}
                text={labels.filterPanel.trigger(activeCount)}
                icon={SlidersHorizontal}
                variant="secondary"
                className="filter-panel-lib__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(true)}
            />

            <div className={cn("filter-panel-lib", open && "filter-panel-lib--open", className)}>
                <div className="filter-panel-lib__backdrop" aria-hidden="true" onClick={close}/>
                <div
                    ref={sheetRef}
                    id={panelId}
                    className="filter-panel-lib__sheet"
                    role={open ? "dialog" : undefined}
                    aria-modal={open ? true : undefined}
                    aria-labelledby={open ? titleId : undefined}
                    onKeyDown={handleKeyDown}
                >
                    <div className="filter-panel-lib__head">
                        <h2 id={titleId} className="filter-panel-lib__title">{title ?? labels.filterBar.filtersTitle}</h2>
                        <BareButtonLib className="filter-panel-lib__close" aria-label={labels.common.close} onClick={close}>
                            <X size={20} aria-hidden="true"/>
                        </BareButtonLib>
                    </div>

                    <div className="filter-panel-lib__body">{children}</div>

                    <div className="filter-panel-lib__foot">
                        {onReset && activeCount > 0 && (
                            <ButtonLib text={labels.common.reset} variant="secondary" onClick={onReset}/>
                        )}
                        <ButtonLib text={resultLabel ?? labels.filterPanel.seeResults} onClick={close}/>
                    </div>
                </div>
            </div>
        </>
    );
}
