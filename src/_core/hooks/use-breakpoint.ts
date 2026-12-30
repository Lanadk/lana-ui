"use client";

import { useMediaQuery } from "@/_core/hooks/use-media-query";

/**
 * Tailwind breakpoints, in rem like Tailwind: a media query compares against the browser's rem,
 * and px would shift the breakpoint when the user enlarges the default font.
 *
 */
export const MEDIA_QUERIES = {
    sm: "(min-width: 40rem)",
    lg: "(min-width: 64rem)",
    xl: "(min-width: 80rem)",
} as const;

export type Breakpoint = "phone" | "tablet" | "desktop";

/**
 * Current window tier: phone below `sm`, desktop from `xl` on, tablet in between.
 * `null` on the server and during hydration.
 * Reserved for what CSS cannot do (chart options, columns of a virtualized list):
 * a library component adapts to its container, with container queries.
 */
export function useBreakpoint(): Breakpoint | null {
    const atLeastSm = useMediaQuery(MEDIA_QUERIES.sm);
    const atLeastXl = useMediaQuery(MEDIA_QUERIES.xl);
    if (atLeastSm === null || atLeastXl === null) return null;
    if (!atLeastSm) return "phone";
    return atLeastXl ? "desktop" : "tablet";
}
