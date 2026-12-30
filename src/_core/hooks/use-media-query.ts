"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Follows a media query live. `null` on the server and during hydration,
 * then the real value: the first client render matches the server HTML.
 */
export function useMediaQuery(query: string): boolean | null {
    const subscribe = useCallback((onChange: () => void) => {
        const media = window.matchMedia(query);
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, [query]);

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => null,
    );
}
