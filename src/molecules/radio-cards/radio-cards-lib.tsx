"use client";

import React, { useId } from "react";
import { cn } from "@/_core/utils/cn";

export interface RadioCardOption {
    id: string;
    label: string;
    /** What the option implies, in one or two sentences. */
    description?: string;
    /** Small tag next to the name (e.g. "default"). */
    badge?: string;
}

export interface RadioCardsLibProps {
    /** Group title (`legend`). */
    legend: string;
    options: RadioCardOption[];
    /** Id of the checked option; null: none (setting outside the offered options). */
    value: string | null;
    /** Called when an option is chosen, including by clicking the one already checked. */
    onSelect: (id: string) => void;
    className?: string;
}

/**
 * RadioCardsLib
 * Single choice presented as cards (real radio buttons, native keyboard):
 * grid on large screens, small cards in two columns on phones.
 */
export function RadioCardsLib({ legend, options, value, onSelect, className }: RadioCardsLibProps) {
    const name = useId();
    return (
        <fieldset className={cn("radio-cards", className)}>
            <legend className="radio-cards__legend">{legend}</legend>
            <div className="radio-cards__list">
                {options.map((o) => (
                    <label key={o.id} className="radio-cards__card">
                        <input
                            type="radio"
                            name={name}
                            className="radio-cards__radio"
                            checked={value === o.id}
                            onChange={() => onSelect(o.id)}
                            onClick={() => {
                                if (value === o.id) onSelect(o.id);
                            }}
                        />
                        <span className="radio-cards__name">
                            {o.label}
                            {o.badge && <span className="radio-cards__badge">{o.badge}</span>}
                        </span>
                        {o.description && <span className="radio-cards__text">{o.description}</span>}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
