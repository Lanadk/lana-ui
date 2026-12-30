"use client"

import React from 'react';
import { cn } from "@/_core/utils/cn";

export interface SpanLibProps {
    id?: string;
    /** Content to display */
    children?: React.ReactNode;
    /** Click callback (optional): the text becomes a real `<button>` */
    onClick?: () => void;
    /** Accessible name of the button, when its content does not give one (icon only, "×"…) */
    ariaLabel?: string;
    /** Additional classes */
    className?: string;
    /** Additional styles */
    style?: React.CSSProperties;
}

export const SpanLib: React.FC<SpanLibProps> = ({
                                                    id,
                                                    children,
                                                    onClick,
                                                    ariaLabel,
                                                    className,
                                                    style,
                                                }) => {
    if (onClick) {
        return (
            <button
                id={id}
                type="button"
                className={cn("span-lib span-lib--clickable", className)}
                style={style}
                onClick={onClick}
                aria-label={ariaLabel}
            >
                {children}
            </button>
        );
    }

    return (
        <span id={id} className={cn("span-lib", className)} style={style}>
            {children}
        </span>
    );
};
