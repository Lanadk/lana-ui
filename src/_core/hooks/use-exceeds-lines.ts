"use client";

import { useCallback, useState } from "react";

/** Line height assumed when the style gives none. */
const DEFAULT_LINE_HEIGHT = 20;

/**
 * Does the text exceed `lines` lines at its current width? Measured on the
 * content height, so right whether the text is clamped or not.
 */
export function useExceedsLines(lines: number) {
    const [exceeds, setExceeds] = useState(false);

    const ref = useCallback((element: HTMLElement | null) => {
        if (!element || typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(() => {
            const lineHeight = parseFloat(getComputedStyle(element).lineHeight) || DEFAULT_LINE_HEIGHT;
            setExceeds(element.scrollHeight > lineHeight * lines + 1);
        });
        observer.observe(element);
        return () => observer.disconnect();
    }, [lines]);

    return [ref, exceeds] as const;
}
