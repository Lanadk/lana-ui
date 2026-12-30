"use client";

import { useCallback, useState } from "react";

/** Is the content of an area wider than the area? Followed when either changes size. */
export function useOverflowsX() {
    const [overflows, setOverflows] = useState(false);

    const ref = useCallback((element: HTMLElement | null) => {
        if (!element || typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(() => setOverflows(element.scrollWidth > element.clientWidth + 1));
        observer.observe(element);
        for (const child of element.children) observer.observe(child);
        return () => observer.disconnect();
    }, []);

    return [ref, overflows] as const;
}
