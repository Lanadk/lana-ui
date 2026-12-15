import React from "react";

export type BareButtonLibProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
    /** Clickable content (badge, image…), rendered as is. */
    children: React.ReactNode;
};

/**
 * BareButtonLib
 * Unstyled button around any content: makes it reachable
 * by keyboard (Tab) and clickable, for instance as the trigger of a tooltip
 * (TooltipLib passes its listeners to it). For a button with text or an icon,
 * use ButtonLib.
 */
export function BareButtonLib({ children, className = "", ...props }: BareButtonLibProps) {
    return (
        <button type="button" {...props} className={`bare-button-lib ${className}`.trim()}>
            {children}
        </button>
    );
}
