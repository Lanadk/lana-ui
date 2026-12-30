"use client";

import React, { useId } from "react";
import { cn } from "@/_core/utils/cn";

export type PageStateLibProps = {
    className?: string;
    /** Code shown large above the title (e.g. "404"). Optional. */
    code?: string;
    /** State title (e.g. "Page not found"). */
    title: string;
    /** Short explanation, in one or two sentences. */
    description?: React.ReactNode;
    /** Offered actions: `<a>` links or buttons (ButtonLib…). */
    children?: React.ReactNode;
};

/**
 * Full-screen page state (not found, error…): code, title, text and
 * actions, centered. No dependency on Next routing: the links passed as
 * `children` are plain `<a href>`.
 */
export function PageStateLib({ className, code, title, description, children }: PageStateLibProps) {
    const titleId = useId();
    return (
        <section className={cn("page-state-lib", className)} aria-labelledby={titleId}>
            {code && <p className="page-state-lib__code" aria-hidden="true">{code}</p>}
            <h1 id={titleId} className="page-state-lib__title">{title}</h1>
            {description && <p className="page-state-lib__description">{description}</p>}
            {children && <div className="page-state-lib__actions">{children}</div>}
        </section>
    );
}
