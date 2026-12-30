"use client";

import React, { useId } from "react";
import { SpanLib } from "@/atoms/span/span-lib";

export interface FilterGroupLibProps {
    /** Label shown above the group (e.g. "Edition", "Category", "Domain") */
    label: string;
    /** Group controls (buttons, select, input...) */
    children: React.ReactNode;
    /** Extra classes for the children container (default: flex-wrap gap-2) */
    className?: string;
}

/**
 * Groups a set of filter controls (choice buttons, select,
 * search field...) under an explicit label, with a clear visual
 * separation between neighboring groups. Meant for rows of buttons
 * that, on their own, do not say what they filter: the existing controls
 * are wrapped without changing their logic, only the "what" is added.
 */
export const FilterGroupLib: React.FC<FilterGroupLibProps> = ({ label, children, className }) => {
    const labelId = useId();
    return (
        <div role="group" aria-labelledby={labelId} className="filter-group-lib">
            <SpanLib id={labelId} className="filter-group-lib__label">{label}</SpanLib>
            <div className={`filter-group-lib__content flex flex-wrap gap-2 ${className ?? ""}`}>
                {children}
            </div>
        </div>
    );
};
