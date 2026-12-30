"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnchorSection } from "@/organisms/anchor-section/anchor.types";

/**
 * Empty room under the content, just enough for the last entry of the
 * table of contents to reach the top of the screen like the others.
 */
export function AnchorSpacerLib({ sections }: { sections: AnchorSection[] }) {
    const spacer = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        const last = sections.at(-1);
        const id = last?.children?.at(-1)?.id ?? last?.id;
        const measure = () => {
            const target = id ? document.getElementById(id) : null;
            if (!target || !spacer.current) return;
            const line = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
            const below = document.documentElement.scrollHeight - spacer.current.offsetHeight
                - (target.getBoundingClientRect().top + window.scrollY);
            setHeight(Math.max(0, Math.ceil(window.innerHeight - line - below)));
        };
        measure();
        // The content grows when the data arrives.
        const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
        resize?.observe(document.body);
        window.addEventListener("resize", measure);
        return () => {
            resize?.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [sections]);

    return <div ref={spacer} aria-hidden="true" style={{ height }} />;
}

/** @deprecated Renamed `AnchorSpacerLib`. */
export const AnchorSpacer = AnchorSpacerLib;
