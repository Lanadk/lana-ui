"use client";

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
const readHash = () => window.location.hash.slice(1);
// Server side, no URL: first tab, then the URL's one on hydration.
const serverHash = () => "";

/**
 * Tab state of a TabLayout: the open section. Without a choice by
 * the user, it is the URL's `#id` one (direct link, reload,
 * Back button), otherwise the first one.
 */
export function TabSectionProvider({ ids, children }: { ids: string[]; children: React.ReactNode }) {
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
        if (window.location.hash !== `#${id}`) window.history.replaceState(null, "", `#${id}`);
    }, []);

    const activeId = chosen ?? (ids.includes(hash) ? hash : ids[0] ?? "");
    const value = useMemo(() => ({ activeId, select }), [activeId, select]);

    return <TabSectionContext.Provider value={value}>{children}</TabSectionContext.Provider>;
}

export const useTabSection = () => useContext(TabSectionContext);
