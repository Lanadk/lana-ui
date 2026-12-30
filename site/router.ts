import { useSyncExternalStore } from "react";

export type Route = { kind: "home" } | { kind: "components" } | { kind: "guide"; id: string } | { kind: "component"; path: string };

export const componentHref = (path: string) => `?page=${path}`;
export const COMPONENTS_HREF = "?page=components";
export const guideHref = (id: string) => `?guide=${id}`;

const NAVIGATION = "lana-ui:navigate";

function readRoute(search: string): Route {
    const params = new URLSearchParams(search);
    const page = params.get("page");
    const guide = params.get("guide");
    // `?type=Atoms`: former address of the lists by level.
    if (page === "components" || params.has("type")) return { kind: "components" };
    if (page) return { kind: "component", path: page };
    if (guide) return { kind: "guide", id: guide };
    return { kind: "home" };
}

function subscribe(notify: () => void) {
    window.addEventListener("popstate", notify);
    window.addEventListener(NAVIGATION, notify);
    return () => {
        window.removeEventListener("popstate", notify);
        window.removeEventListener(NAVIGATION, notify);
    };
}

export function useRoute(): Route {
    return readRoute(useSyncExternalStore(subscribe, () => window.location.search));
}

export function navigate(href: string) {
    window.history.pushState(null, "", href);
    window.dispatchEvent(new Event(NAVIGATION));
    // With an anchor, the table of contents scrolls once the heading is there.
    if (!href.includes("#")) window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("content")?.focus({ preventScroll: true });
}

/** Turns the clicks on the links of the site into a change of page without a reload. */
export function interceptLinks() {
    const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const href = (event.target as Element).closest?.("a")?.getAttribute("href");
        if (href === "#") {
            // Links of the examples: they lead nowhere, and would scroll back to the top.
            event.preventDefault();
        } else if (href?.startsWith("?") || href === "./") {
            event.preventDefault();
            navigate(href);
        }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
}
