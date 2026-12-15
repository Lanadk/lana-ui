"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";

export type ScrollProgressSection = {
    /** id of the page element that starts the section. */
    id: string;
    /** Label (on hover, and briefly while scrolling). */
    label: string;
};

export type ScrollProgressLibProps = {
    sections: ScrollProgressSection[];
    ariaLabel?: string;
    /** Stuck to the right edge of the screen (default, hidden on touch screens: the browser's
     *  native bar is enough); `false`: in the flow (demo). */
    fixed?: boolean;
    className?: string;
};

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/** Share of the page already scrolled, from 0 (top) to 1 (bottom). */
export function scrollShare(scrollY: number, maxScroll: number): number {
    return maxScroll > 0 ? clamp01(scrollY / maxScroll) : 0;
}

/** Position of each section on the bar (0 to 1): the scroll share at which it reaches the top of the screen. */
export function sectionPositions(tops: number[], maxScroll: number): number[] {
    return tops.map((top) => (maxScroll > 0 ? clamp01(top / maxScroll) : 0));
}

/** Active section: the last one whose start passed the mark (middle of the screen). */
export function activeSectionIndex(tops: number[], markY: number): number {
    let active = 0;
    tops.forEach((top, i) => { if (top <= markY) active = i; });
    return active;
}

const sameValues = (a: number[] | null, b: number[]) =>
    a !== null && a.length === b.length && a.every((v, i) => Math.abs(v - (b[i] ?? Number.NaN)) < 0.001);

/**
 * Vertical scroll bar: its fill follows the view's position
 * in the page, and one dot per section (placed where the section reaches the top
 * of the screen) leads to that section. A section's label shows on hover,
 * on focus, and the current section's label while scrolling.
 * Without JavaScript, the dots remain anchors.
 */
export function ScrollProgressLib({ sections, ariaLabel, fixed = true, className = "" }: ScrollProgressLibProps) {
    const defaultAriaLabel = useLanaLabels().scrollProgress.ariaLabel;
    ariaLabel ??= defaultAriaLabel;
    const rootRef = useRef<HTMLElement>(null);
    const [positions, setPositions] = useState<number[] | null>(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        let frame = 0;
        let scrollEnd: ReturnType<typeof setTimeout> | undefined;

        const measureAll = () => {
            frame = 0;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const tops = sections.map(({ id }) => {
                const el = document.getElementById(id);
                return el ? el.getBoundingClientRect().top + window.scrollY : 0;
            });
            // CSS variable set directly: no React render on every frame.
            rootRef.current?.style.setProperty("--scroll-progress", String(scrollShare(window.scrollY, maxScroll)));
            const next = sectionPositions(tops, maxScroll);
            setPositions((prev) => (sameValues(prev, next) ? prev : next));
            setActive(activeSectionIndex(tops, window.scrollY + window.innerHeight / 2));
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(measureAll); };
        const onScroll = () => {
            schedule();
            rootRef.current?.classList.add("is-scrolling");
            clearTimeout(scrollEnd);
            scrollEnd = setTimeout(() => rootRef.current?.classList.remove("is-scrolling"), 1200);
        };

        measureAll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", schedule);
        // Content loaded later (images, tiles): the page height changes.
        const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
        observer?.observe(document.body);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", schedule);
            observer?.disconnect();
            cancelAnimationFrame(frame);
            clearTimeout(scrollEnd);
        };
    }, [sections]);

    const goTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        const element = document.getElementById(id);
        if (!element) return;
        e.preventDefault();
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        element.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    };

    const lastIndex = Math.max(sections.length - 1, 1);

    return (
        <nav ref={rootRef} className={`scroll-progress-lib${fixed ? " scroll-progress-lib--fixed" : ""} ${className}`} aria-label={ariaLabel}>
            <span className="scroll-progress-lib__track" aria-hidden="true">
                <span className="scroll-progress-lib__fill" />
            </span>
            <ol className="scroll-progress-lib__steps">
                {sections.map(({ id, label }, i) => (
                    <li
                        key={id}
                        className="scroll-progress-lib__step"
                        // Before the first measure: dots spread evenly.
                        style={{ "--step-position": positions?.[i] ?? i / lastIndex } as React.CSSProperties}
                    >
                        <a
                            href={`#${id}`}
                            onClick={goTo(id)}
                            aria-current={i === active ? "location" : undefined}
                            className={`scroll-progress-lib__dot${i === active ? " is-active" : ""}${i < active ? " is-past" : ""}`}
                        >
                            <span className="scroll-progress-lib__label">{label}</span>
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}
