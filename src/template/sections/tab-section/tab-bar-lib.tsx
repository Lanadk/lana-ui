"use client";

import React, { useRef } from "react";
import { cn } from "@/_core/utils/cn";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { useTabSection } from "@/template/sections/tab-section/tab-section-provider";
import { tabId, tabPanelId } from "@/template/sections/tab-section/tab.types";
import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";

interface TabBarLibProps {
    className?: string;
    /** One entry per section: id, label, icon (same sections as the page). */
    sections: AnchorSection[];
    /** Accessible name of the tab list (default: "Sections"). */
    label?: string;
}

/**
 * Tab bar of a TabLayout: one tab per section. ARIA "tabs" pattern:
 * left / right arrows (looping), Home / End, immediate activation.
 */
export function TabBarLib({ className, sections, label }: TabBarLibProps) {
    const { activeId, select } = useTabSection();
    const defaultLabel = useLanaLabels().sections.navLabel;
    label ??= defaultLabel;
    const refs = useRef(new Map<string, HTMLButtonElement>());

    const activate = (index: number) => {
        const section = sections[(index + sections.length) % sections.length];
        if (!section) return;
        select(section.id);
        refs.current.get(section.id)?.focus();
    };

    const onKeyDown = (e: React.KeyboardEvent, index: number) => {
        const targetEl = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: sections.length - 1 }[e.key];
        if (targetEl === undefined) return;
        e.preventDefault();
        activate(targetEl);
    };

    return (
        <div role="tablist" aria-label={label} className={cn("section-tabs", className)}>
            {sections.map(({ id, label: sectionLabel, icon: Icon }, index) => {
                const selected = activeId === id;
                return (
                    <button
                        key={id}
                        ref={(el) => {
                            if (el) refs.current.set(id, el);
                            else refs.current.delete(id);
                        }}
                        type="button"
                        role="tab"
                        id={tabId(id)}
                        aria-selected={selected}
                        aria-controls={tabPanelId(id)}
                        tabIndex={selected ? 0 : -1}
                        className="section-tabs__tab"
                        onClick={() => select(id)}
                        onKeyDown={(e) => onKeyDown(e, index)}
                    >
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{sectionLabel}</span>
                    </button>
                );
            })}
        </div>
    );
}
