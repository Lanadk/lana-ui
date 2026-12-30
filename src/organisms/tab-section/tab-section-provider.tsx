"use client";

import { followAnchor } from "@/organisms/tab-section/follow-anchor";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";

type TabSectionContextType = {
    /** Displayed section. */
    activeId: string;
    /** Opens a section; the URL keeps the tab (`#id`) for a direct link or a reload. */
    select: (id: string) => void;
};

const TabSectionContext = createContext<TabSectionContextType>({
    activeId: "",
    select: () => {},
});

const subscribeHash = (onChange: () => void) => {
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
};
/** The browser encodes accents in the address; a malformed hash is read as is. */
const readHash = () => {
    const hash = window.location.hash.slice(1);
    try {
        return decodeURIComponent(hash);
    } catch {
        return hash;
    }
};
// Server side, no URL: first tab, then the URL's one on hydration.
const serverHash = () => "";

/**
 * Tab state of a TabLayoutLib: the open section. Without a choice by
 * the user, it is the URL's `#id` one (direct link, reload,
 * Back button), otherwise the first one.
 *
 * `sectionTabs` (see `tabsBySection`): the `#id` can also be the one of a
 * section inside a tab, which then opens scrolled to it.
 */
export function TabSectionProvider({ ids, sectionTabs = {}, children }: { ids: string[]; sectionTabs?: Record<string, string>; children: React.ReactNode }) {
    const hash = useSyncExternalStore(subscribeHash, readHash, serverHash);
    const [chosen, setChosen] = useState<string | null>(null);

    // A URL change that does not come from a tab (Back, # link…) takes over.
    useEffect(() => {
        const suivreUrl = () => setChosen(null);
        window.addEventListener("hashchange", suivreUrl);
        return () => window.removeEventListener("hashchange", suivreUrl);
    }, []);

    const select = useCallback((id: string) => {
        setChosen(id);
        if (readHash() !== id) window.history.replaceState(null, "", `#${id}`);
    }, []);

    const tabOfHash = Object.hasOwn(sectionTabs, hash) ? sectionTabs[hash] : undefined;
    const activeId = chosen ?? (ids.includes(hash) ? hash : tabOfHash ?? ids[0] ?? "");

    useEffect(() => {
        if (tabOfHash && chosen === null) return followAnchor(hash);
    }, [hash, tabOfHash, chosen]);

    const value = useMemo(() => ({ activeId, select }), [activeId, select]);

    return <TabSectionContext.Provider value={value}>{children}</TabSectionContext.Provider>;
}

export const useTabSection = () => useContext(TabSectionContext);
