"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { SpanLib } from "@/atoms/span/span-lib";
import type { FilterField } from "@/_core/filtering/filter-bar.types";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";

export function AddFieldDropdownLib({
                                     fields,
                                     activeFields,
                                     onAdd,
                                 }: {
    fields: FilterField[];
    activeFields: string[];
    onAdd: (field: string) => void;
}) {
    const labels = useLanaLabels();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuId = useId();

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const close = () => {
        setOpen(false);
        buttonRef.current?.focus();
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (!open || e.key !== "Escape") return;
        // Only the menu closes, not the panel or dialog around it.
        e.stopPropagation();
        close();
    };

    const available = fields.filter((f) => !activeFields.includes(f.field));
    if (available.length === 0) return null;

    return (
        <div className="fb-add" ref={ref} onKeyDown={onKeyDown}>
            <ButtonLib
                ref={buttonRef}
                text={labels.filterBar.addFilter}
                size="small"
                variant="tertiary"
                aria-expanded={open}
                aria-controls={open ? menuId : undefined}
                onClick={() => setOpen((v) => !v)}
            />

            {open && (
                <div id={menuId} className="fb-add__dropdown">
                    {available.map((f) => (
                        <button
                            key={f.field}
                            type="button"
                            className="fb-add__item"
                            onClick={() => {
                                onAdd(f.field);
                                close();
                            }}
                        >
                            <SpanLib>{f.label}</SpanLib>
                            <span className="fb-add__type">{labels.filterBar.types[f.type]}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}