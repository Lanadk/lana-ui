import React from "react";
import { cn } from "@/_core/utils/cn";

export type BareButtonLibProps = Omit<React.ComponentPropsWithRef<"button">, "type"> & {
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
export function BareButtonLib({ children, className, ...props }: BareButtonLibProps) {
    return (
        <button type="button" {...props} className={cn("bare-button-lib", className)}>
            {children}
        </button>
    );
}
