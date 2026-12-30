import React from "react";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export interface HeroPanelLibProps {
    /** Page title (`h1`). */
    title: string;
    /** Eyebrow in a pill: the section, the date… */
    eyebrow?: string;
    icon?: React.ElementType;
    /** Tint of the banner, e.g. `var(--lana-chart-1)`. */
    color?: string;
    /** Information that belongs to the header. */
    children?: React.ReactNode;
    className?: string;
}

/**
 * Page header set apart from the content: tinted banner, edge to edge on phones
 * (within the `BaseLayoutLib` margin), a card above that.
 */
export function HeroPanelLib({ title, eyebrow, icon: Icon, color: requestedColor, children, className }: Readonly<HeroPanelLibProps>) {
    const color = safeColor(requestedColor);
    return (
        <header
            className={cn("hero-panel-lib", className)}
            style={color ? ({ "--hero-color": color } as React.CSSProperties) : undefined}
        >
            {eyebrow && (
                <p className="hero-panel-lib__eyebrow">
                    {Icon && <Icon aria-hidden="true" size={15} />}
                    {eyebrow}
                </p>
            )}
            <h1 className="hero-panel-lib__title">{title}</h1>
            {children}
        </header>
    );
}
