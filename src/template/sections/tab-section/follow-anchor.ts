const GESTURES = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/** Time for a page's data to arrive. */
const MAX_WAIT_MS = 10_000;

/**
 * Brings the section `id` to the top of the screen, and keeps it there while the
 * page loads: it may arrive after opening, and what comes before it grows.
 * Stops as soon as the user acts.
 */
export function followAnchor(id: string): () => void {
    // No requestAnimationFrame: it is on hold in a tab opened in the background.
    let pending: ReturnType<typeof setTimeout> | undefined;
    const align = () => {
        pending = undefined;
        document.getElementById(id)?.scrollIntoView({ block: "start" });
    };
    const schedule = () => {
        pending ??= setTimeout(align, 16);
    };
    const mutations = new MutationObserver(schedule);
    const stop = () => {
        clearTimeout(pending);
        clearTimeout(timer);
        mutations.disconnect();
        for (const gesture of GESTURES) window.removeEventListener(gesture, stop, { capture: true });
    };
    const timer = setTimeout(stop, MAX_WAIT_MS);
    mutations.observe(document.body, { childList: true, subtree: true });
    for (const gesture of GESTURES) window.addEventListener(gesture, stop, { capture: true, passive: true });
    schedule();
    return stop;
}
