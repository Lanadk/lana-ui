"use client";

import React, { useEffect, useState } from "react";
import { scrollBehavior } from "@/_core/utils/scroll-behavior";
import { ChevronDown, ChevronUp } from "lucide-react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface MatchNavigatorLibProps {
    /** Area whose `<mark>` elements are the matches to go through. */
    targetRef: React.RefObject<HTMLElement | null>;
    /** Searched word; empty: the bar disappears. */
    query: string;
    className?: string;
}

const CURRENT = "is-current-match";
const marksOf = (zone: HTMLElement | null) => Array.from(zone?.querySelectorAll<HTMLElement>("mark") ?? []);

/** Bar fixed at the bottom of the screen: number of matches and jump from one to the next. */
export function MatchNavigatorLib({ targetRef, query, className }: Readonly<MatchNavigatorLibProps>) {
    const labels = useLanaLabels().matchNavigator;
    const [total, setTotal] = useState(0);
    const [position, setPosition] = useState({ query, index: -1 });
    const index = position.query === query ? Math.min(position.index, total - 1) : -1;
    const active = query.trim() !== "";

    useEffect(() => {
        if (!active) return;
        let zone: HTMLElement | null = null;
        const count = () => {
            zone = targetRef.current;
            setTotal(marksOf(zone).length);
        };
        const frame = requestAnimationFrame(count);
        // The whole page, not the area alone: it may be mounted, or replaced, after this bar.
        const observer = new MutationObserver(count);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            marksOf(zone).forEach((mark) => mark.classList.remove(CURRENT));
        };
    }, [targetRef, query, active]);

    if (!active) return null;

    const go = (step: 1 | -1) => {
        const marks = marksOf(targetRef.current);
        if (marks.length === 0) return;
        const start = index < 0 && step < 0 ? 0 : index;
        const next = (start + step + marks.length) % marks.length;
        marks.forEach((mark, i) => mark.classList.toggle(CURRENT, i === next));
        const mark = marks[next];
        // In a clamped text, its block is what gets scrolled to.
        (mark?.closest("[data-match-folded]") ?? mark)?.scrollIntoView?.({ block: "center", behavior: scrollBehavior() });
        setPosition({ query, index: next });
    };

    return (
        <div className={cn("match-navigator-lib", className)}>
            <span className="match-navigator-lib__count" aria-live="polite">
                {index < 0 ? labels.total(total) : labels.position(index + 1, total)}
            </span>
            <BareButtonLib className="match-navigator-lib__button" aria-label={labels.previous} disabled={total === 0} onClick={() => go(-1)}>
                <ChevronUp aria-hidden="true" size={20} />
            </BareButtonLib>
            <BareButtonLib className="match-navigator-lib__button" aria-label={labels.next} disabled={total === 0} onClick={() => go(1)}>
                <ChevronDown aria-hidden="true" size={20} />
            </BareButtonLib>
        </div>
    );
}
