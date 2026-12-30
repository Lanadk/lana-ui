"use client";

import React from "react";
import { scrollBehavior } from "@/_core/utils/scroll-behavior";
import { ChevronDown } from "lucide-react";
import { cn } from "@/_core/utils/cn";

export type ScrollHintLibProps = {
    /** id of the element to scroll to. */
    target: string;
    /** Label (e.g. "Scroll to the news"). */
    label: string;
    className?: string;
};

/**
 * Invitation to scroll: a mouse whose wheel goes down, a label,
 * a bouncing chevron. It is a link to `#target`: on click, smooth
 * scroll to the target (instant if the user refuses animations;
 * without JavaScript, the anchor still works). Animations off with
 * `prefers-reduced-motion`.
 */
export function ScrollHintLib({ target, label, className }: ScrollHintLibProps) {
    const scrollToTarget = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const element = document.getElementById(target);
        if (!element) return;
        e.preventDefault();
        element.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    };

    return (
        <a href={`#${target}`} className={cn("scroll-hint-lib", className)} onClick={scrollToTarget}>
            <span className="scroll-hint-lib__mouse" aria-hidden="true">
                <span className="scroll-hint-lib__wheel" />
            </span>
            <span className="scroll-hint-lib__text">{label}</span>
            <ChevronDown className="scroll-hint-lib__chevron" size={18} aria-hidden="true" />
        </a>
    );
}
