"use client";

/**
 * `window.matchMedia` for tests (jsdom has none), on a window of a given width.
 * Understands `(min-width: Nrem)` and `(min-width: Npx)` queries, with 1rem = 16px.
 * `resize` changes the width and notifies the queries whose result changes.
 */
export function mockMatchMedia(initialWidth: number): { resize: (width: number) => void } {
    let width = initialWidth;
    const listeners = new Map<string, Set<() => void>>();

    const matches = (query: string): boolean => {
        const found = /min-width:\s*([\d.]+)(rem|px)/.exec(query);
        if (!found) return false;
        const value = Number(found[1]);
        return width >= (found[2] === "rem" ? value * 16 : value);
    };

    window.matchMedia = ((query: string) => ({
        get matches() { return matches(query); },
        media: query,
        addEventListener: (_: string, cb: () => void) => {
            if (!listeners.has(query)) listeners.set(query, new Set());
            listeners.get(query)?.add(cb);
        },
        removeEventListener: (_: string, cb: () => void) => { listeners.get(query)?.delete(cb); },
    })) as unknown as typeof window.matchMedia;

    return {
        resize: (next: number) => {
            const before = new Map([...listeners.keys()].map(query => [query, matches(query)]));
            width = next;
            listeners.forEach((callbacks, query) => {
                if (before.get(query) !== matches(query)) callbacks.forEach(cb => cb());
            });
        },
    };
}
