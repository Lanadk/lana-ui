"use client";

import React, { useRef } from "react";

/**
 * Behaviour of the ARIA "tabs" pattern: a single tab in the tab order, left / right
 * arrows (looping), Home / End, immediate activation. Gives the attributes of each tab;
 * the caller adds `id` and `aria-controls`.
 */
export function useTabList(ids: string[], activeId: string, onSelect: (id: string) => void) {
    const tabs = useRef(new Map<string, HTMLButtonElement>());

    const onKeyDown = (event: React.KeyboardEvent, index: number) => {
        const target = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: ids.length - 1 }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        const id = ids[(target + ids.length) % ids.length]!;
        onSelect(id);
        tabs.current.get(id)?.focus();
    };

    return (id: string) => ({
        ref: (element: HTMLButtonElement | null) => {
            if (element) tabs.current.set(id, element);
            else tabs.current.delete(id);
        },
        type: "button" as const,
        role: "tab",
        "aria-selected": id === activeId,
        tabIndex: id === activeId ? 0 : -1,
        onClick: () => onSelect(id),
        onKeyDown: (event: React.KeyboardEvent) => onKeyDown(event, ids.indexOf(id)),
    });
}
