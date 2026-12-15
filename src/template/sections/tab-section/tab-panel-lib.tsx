"use client";

import React from "react";
import { useTabSection } from "@/template/sections/tab-section/tab-section-provider";
import { tabId, tabPanelId } from "@/template/sections/tab-section/tab.types";
import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";
import { AnchorSectionProvider } from "@/template/sections/anchor-section/anchor-section-provider";
import { AnchorNavLib } from "@/template/sections/anchor-section/anchor-nav-lib";

interface TabPanelLibProps {
    className?: string;
    /** Tab id (the one passed to TabLayout / TabBarLib). */
    id: string;
    /**
     * The tab's sections (its subtopics). From one on, a side nav
     * lists them (AnchorNavLib: follows scrolling, a click leads there), so that all
     * tabs keep the same layout. Without sections: full width.
     */
    sections?: AnchorSection[];
    /** Title of the sections nav (default: "Sections"). */
    navLabel?: string;
    children: React.ReactNode;
}

/**
 * Panel of a TabLayout tab: visible only when the tab is
 * open. The others stay mounted, hidden (`hidden`): a `lazy` section
 * loads the first time its tab opens, then is not reloaded.
 */
export function TabPanelLib({ className, id, sections = [], navLabel, children }: TabPanelLibProps) {
    const { activeId } = useTabSection();
    // The tab's sections are spaced by the container (gap), not by their margins.
    const body = <div className="tab-panel__sections">{children}</div>;
    return (
        <div role="tabpanel" id={tabPanelId(id)} aria-labelledby={tabId(id)} hidden={activeId !== id} className={className}>
            {sections.length > 0 ? (
                <AnchorSectionProvider initialId={sections[0]?.id}>
                    <div className="flex gap-8 items-start">
                        {/* --sticky-offset: height of a sticky header above, if any. */}
                        <aside className="hidden xl:block w-52 shrink-0 sticky top-[var(--sticky-offset,2rem)] self-start">
                            <AnchorNavLib sections={sections} label={navLabel} />
                        </aside>
                        <div className="flex-1 min-w-0">{body}</div>
                    </div>
                </AnchorSectionProvider>
            ) : (
                body
            )}
        </div>
    );
}
