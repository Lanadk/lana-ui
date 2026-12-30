"use client";

import React, { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/_core/utils/cn";

export interface AccordionLibItem {
    id: string;
    title: string;
    /** Discreet text right of the title (e.g. a summary, a number). */
    hint?: string;
    content: React.ReactNode;
}

interface AccordionLibProps {
    items: AccordionLibItem[];
    /** Several panels open at once (default); `false` = opening one closes the others. */
    multiple?: boolean;
    /** Panels open on first render (default: all closed). */
    defaultOpenIds?: string[];
    className?: string;
}

/**
 * AccordionLib
 * List of collapsible panels (ARIA "accordion" pattern): each header
 * is a button (`aria-expanded`, `aria-controls`), its panel a region
 * labelled by it, removed from the render when closed. Keyboard: Tab
 * between headers, Enter / Space to open or close, up / down
 * arrows, Home / End to move from one header to another.
 */
export function AccordionLib({ items, multiple = true, defaultOpenIds = [], className }: AccordionLibProps) {
    const prefix = useId();
    const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpenIds));

    const toggle = (id: string) =>
        setOpen((current) => {
            const next = new Set(multiple ? current : []);
            if (current.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const focusHeader = (index: number) => {
        const item = items[(index + items.length) % items.length];
        if (item) document.getElementById(`${prefix}-header-${item.id}`)?.focus();
    };

    const onKeyDown = (e: React.KeyboardEvent, index: number) => {
        if (e.key === "ArrowDown") focusHeader(index + 1);
        else if (e.key === "ArrowUp") focusHeader(index - 1);
        else if (e.key === "Home") focusHeader(0);
        else if (e.key === "End") focusHeader(items.length - 1);
        else return;
        e.preventDefault();
    };

    return (
        <div className={cn("flex flex-col divide-y rounded-lg border border-main bg-surface-2", className)} style={{ borderColor: "var(--lana-border-main)" }}>
            {items.map((item, i) => {
                const expanded = open.has(item.id);
                const headerId = `${prefix}-header-${item.id}`;
                const panelId = `${prefix}-panel-${item.id}`;
                return (
                    <div key={item.id} className="border-main">
                        <h4 className="m-0">
                            <button
                                type="button"
                                id={headerId}
                                aria-expanded={expanded}
                                aria-controls={panelId}
                                onClick={() => toggle(item.id)}
                                onKeyDown={(e) => onKeyDown(e, i)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium hover:bg-surface-3 focus-visible:outline-2"
                                style={{ color: "var(--lana-foreground)" }}
                            >
                                <span className="flex-1">{item.title}</span>
                                {item.hint && <span className="text-xs" style={{ color: "var(--lana-subtitle-accent)" }}>{item.hint}</span>}
                                <ChevronDown
                                    aria-hidden="true"
                                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                                    style={{ color: "var(--lana-subtitle-accent)" }}
                                />
                            </button>
                        </h4>
                        <div id={panelId} role="region" aria-labelledby={headerId} hidden={!expanded} className="px-4 pb-4">
                            {expanded && item.content}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
