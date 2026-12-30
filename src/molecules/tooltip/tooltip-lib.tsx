"use client";

import React, { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/_core/utils/cn";

export type TooltipPlacement = "top" | "right" | "bottom" | "left";

export type TooltipLibProps = {
    /** Bubble text. Empty, `null` or `disabled`: no bubble, the child is rendered as is. */
    content: React.ReactNode;
    /**
     * The element triggering the bubble (link, button…), a single one. It receives the
     * hover / focus listeners and `aria-describedby` while the bubble is open.
     */
    children: React.ReactElement<TriggerProps>;
    /** Side where the bubble shows (default: `top`). */
    placement?: TooltipPlacement;
    /** Delay before opening on hover, in ms (keyboard focus opens right away). */
    delay?: number;
    disabled?: boolean;
    /** Classes of the bubble. */
    className?: string;
};

type TriggerProps = {
    onMouseEnter?: React.MouseEventHandler;
    onMouseLeave?: React.MouseEventHandler;
    onFocus?: React.FocusEventHandler;
    onBlur?: React.FocusEventHandler;
    onPointerDown?: React.PointerEventHandler;
    "aria-describedby"?: string;
};

/** Gap between the trigger and the bubble, in px. */
const TRIGGER_GAP = 8;

/** Bubble anchor point (screen coordinates); the CSS shifts it according to the side. */
export function tooltipAnchor(rect: Pick<DOMRect, "top" | "right" | "bottom" | "left">, placement: TooltipPlacement) {
    const midX = (rect.left + rect.right) / 2;
    const midY = (rect.top + rect.bottom) / 2;
    switch (placement) {
        case "right": return { left: rect.right + TRIGGER_GAP, top: midY };
        case "left": return { left: rect.left - TRIGGER_GAP, top: midY };
        case "bottom": return { left: midX, top: rect.bottom + TRIGGER_GAP };
        default: return { left: midX, top: rect.top - TRIGGER_GAP };
    }
}

/** Minimum margin between the bubble and the screen edge, in px. */
const SCREEN_MARGIN = 8;

/**
 * Offset to apply to a bubble so it stays on screen: on the
 * horizontal axis (bubble above / below) or vertical (left / right).
 * 0 if it already fits; if it is wider than the screen, its start is aligned.
 */
export function tooltipShift(
    rect: Pick<DOMRect, "top" | "right" | "bottom" | "left">,
    placement: TooltipPlacement,
    viewport: { width: number; height: number },
): { x: number; y: number } {
    const shiftInto = (lo: number, hi: number, size: number) => {
        if (lo < SCREEN_MARGIN) return SCREEN_MARGIN - lo;
        if (hi > size - SCREEN_MARGIN) return Math.max(size - SCREEN_MARGIN - hi, SCREEN_MARGIN - lo);
        return 0;
    };
    return placement === "top" || placement === "bottom"
        ? { x: shiftInto(rect.left, rect.right, viewport.width), y: 0 }
        : { x: 0, y: shiftInto(rect.top, rect.bottom, viewport.height) };
}

/** Focus coming from the keyboard (not a click): the only case where focus opens the bubble. */
const isKeyboardFocus = (el: Element) => {
    try {
        return el.matches(":focus-visible");
    } catch {
        return true; // unknown selector (old browser): show the bubble
    }
};

/**
 * Short help bubble (an icon's label, a shortcut…): on mouse hover
 * (after `delay`) and on keyboard focus. Closes when the mouse or focus
 * leaves, with Escape, on click on the trigger and on scroll. Rendered in
 * `document.body` (fixed position): never clipped by an `overflow` parent.
 * For an explanation opened on click, see `InfoTipLib`.
 */
export function TooltipLib({ content, children, placement = "top", delay = 150, disabled = false, className }: TooltipLibProps) {
    const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
    /** Hover waiting to open (the delay runs in the effect below). */
    const [pendingTarget, setPendingTarget] = useState<Element | null>(null);
    const id = useId();
    const bubbleRef = useRef<HTMLSpanElement>(null);
    const enabled = !disabled && content !== null && content !== undefined && content !== "" && content !== false;
    const isOpen = enabled && position !== null;

    // The bubble is centered on its trigger: near an edge (mobile), it
    // would overflow. Measured once rendered, it is moved back on screen
    // (style set directly, before display: no extra render).
    useLayoutEffect(() => {
        const bubbleEl = bubbleRef.current;
        if (!bubbleEl || !position) return;
        const { x, y } = tooltipShift(bubbleEl.getBoundingClientRect(), placement, { width: window.innerWidth, height: window.innerHeight });
        bubbleEl.style.left = `${position.left + x}px`;
        bubbleEl.style.top = `${position.top + y}px`;
    }, [position, placement]);

    const closeTip = () => {
        setPendingTarget(null);
        setPosition(null);
    };
    const openTip = (targetEl: Element, wait: number) => {
        if (wait > 0) {
            setPendingTarget(targetEl);
        } else {
            setPendingTarget(null);
            setPosition(tooltipAnchor(targetEl.getBoundingClientRect(), placement));
        }
    };

    // The effect cleanup cancels the delay if the mouse leaves before (close → pending null).
    useEffect(() => {
        if (!pendingTarget) return;
        const timer = setTimeout(() => {
            setPendingTarget(null);
            setPosition(tooltipAnchor(pendingTarget.getBoundingClientRect(), placement));
        }, delay);
        return () => clearTimeout(timer);
    }, [pendingTarget, delay, placement]);

    useEffect(() => {
        if (!isOpen) return;
        const hide = () => setPosition(null);
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
        // The bubble has a fixed position: on scroll, it would no longer follow its trigger.
        window.addEventListener("keydown", onKey);
        window.addEventListener("scroll", hide, true);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("scroll", hide, true);
        };
    }, [isOpen]);

    if (!enabled) {
        // Disabled while it was open or pending (e.g. menu expanded on hover):
        // forget everything, otherwise it would reappear on its own when re-enabled.
        if (position !== null) setPosition(null);
        if (pendingTarget !== null) setPendingTarget(null);
        return children;
    }

    const p = children.props;
    const triggerEl = cloneElement(children, {
        onMouseEnter: (e: React.MouseEvent) => { p.onMouseEnter?.(e); openTip(e.currentTarget, delay); },
        onMouseLeave: (e: React.MouseEvent) => { p.onMouseLeave?.(e); closeTip(); },
        onFocus: (e: React.FocusEvent) => { p.onFocus?.(e); if (isKeyboardFocus(e.target)) openTip(e.currentTarget, 0); },
        onBlur: (e: React.FocusEvent) => { p.onBlur?.(e); closeTip(); },
        onPointerDown: (e: React.PointerEvent) => { p.onPointerDown?.(e); closeTip(); },
        "aria-describedby": isOpen ? [p["aria-describedby"], id].filter(Boolean).join(" ") : p["aria-describedby"],
    });

    return (
        <>
            {triggerEl}
            {isOpen && createPortal(
                <span
                    ref={bubbleRef}
                    id={id}
                    role="tooltip"
                    className={cn(`tooltip-lib tooltip-lib--${placement}`, className)}
                    style={{ left: position.left, top: position.top }}
                >
                    {content}
                </span>,
                document.body
            )}
        </>
    );
}
