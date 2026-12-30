"use client";

import React from "react";
import { useTabList } from "@/_core/hooks/use-tab-list";
import { cn } from "@/_core/utils/cn";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { useTabSection } from "@/organisms/tab-section/tab-section-provider";
import { tabId, tabPanelId } from "@/organisms/tab-section/tab.types";
import { AnchorSection } from "@/organisms/anchor-section/anchor.types";

interface TabBarLibProps {
    className?: string;
    /** One entry per section: id, label, icon (same sections as the page). */
    sections: AnchorSection[];
    /** Accessible name of the tab list (default: "Sections"). */
    label?: string;
}

/**
 * Tab bar of a TabLayoutLib: one tab per section. ARIA "tabs" pattern:
 * left / right arrows (looping), Home / End, immediate activation.
 */
export function TabBarLib({ className, sections, label }: TabBarLibProps) {
    const { activeId, select } = useTabSection();
    const defaultLabel = useLanaLabels().sections.navLabel;
    label ??= defaultLabel;
    const tabProps = useTabList(sections.map((section) => section.id), activeId, select);

    return (
        <div role="tablist" aria-label={label} className={cn("section-tabs", className)}>
            {sections.map(({ id, label: sectionLabel, icon: Icon }) => (
                <button
                    key={id}
                    {...tabProps(id)}
                    id={tabId(id)}
                    aria-controls={tabPanelId(id)}
                    className="section-tabs__tab"
                >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{sectionLabel}</span>
                </button>
            ))}
        </div>
    );
}
