"use client";

import React from "react";
import { useTabList } from "@/_core/hooks/use-tab-list";
import { cn } from "@/_core/utils/cn";

export type TabLibItem = {
    id: string;
    label: string;
    /** Small badge after the label (e.g. a number of measures) */
    badge?: string | number;
};

/**
 * `underline`: underlined tabs (default).
 * `segmented`: pill selector, active tab filled; use it to
 * tell one level of tabs from another, underlined level on the same page.
 */
export type TabsLibVariant = "underline" | "segmented";

interface TabsLibProps {
    className?: string;
    tabs: TabLibItem[];
    activeId: string;
    onChange: (id: string) => void;
    /** Name of the tab list for screen readers */
    ariaLabel: string;
    /** Id prefix (tab ↔ panel), unique in the page */
    idPrefix: string;
    variant?: TabsLibVariant;
    /** Takes the full width, each tab an equal share (e.g. two halves). */
    fullWidth?: boolean;
}

/** Attributes of the panel tied to a tab (to set on the content container). */
export function tabPanelProps(idPrefix: string, id: string) {
    return {
        role: "tabpanel" as const,
        id: `${idPrefix}-panel-${id}`,
        "aria-labelledby": `${idPrefix}-tab-${id}`,
        tabIndex: 0,
    };
}

/**
 * Accessible tab list (ARIA "tabs" pattern): a single tab in
 * the tab order, left/right arrows, Home/End to switch
 * tabs. The content is rendered by the caller, with `tabPanelProps`.
 */
export function TabsLib({ className, tabs, activeId, onChange, ariaLabel, idPrefix, variant = "underline", fullWidth = false }: TabsLibProps) {
    const tabProps = useTabList(tabs.map((tab) => tab.id), activeId, onChange);

    return (
        <div className={cn(`tabs-lib tabs-lib--${variant}`, fullWidth && "tabs-lib--full", className)} role="tablist" aria-label={ariaLabel}>
            {tabs.map((tab) => {
                const active = tab.id === activeId;
                return (
                    <button
                        key={tab.id}
                        {...tabProps(tab.id)}
                        id={`${idPrefix}-tab-${tab.id}`}
                        aria-controls={`${idPrefix}-panel-${tab.id}`}
                        className={`tabs-lib__tab ${active ? "tabs-lib__tab--active" : ""}`}
                    >
                        {/* Invisible bold copy of the label, overlaid: the tab has the width of its active state,
                            neighboring tabs do not move a pixel when it becomes active. */}
                        <span className="tabs-lib__label">
                            <span>{tab.label}</span>
                            <span className="tabs-lib__label-bold" aria-hidden="true">{tab.label}</span>
                        </span>
                        {tab.badge !== undefined && <span className="tabs-lib__badge">{tab.badge}</span>}
                    </button>
                );
            })}
        </div>
    );
}
