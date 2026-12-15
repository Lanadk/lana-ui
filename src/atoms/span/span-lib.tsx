"use client"

import React from 'react';

export interface SpanLibProps {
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
                                                    children,
                                                    onClick,
                                                    ariaLabel,
                                                    className = '',
                                                    style,
                                                }) => {
    if (onClick) {
        return (
            <button
                type="button"
                className={`span-lib span-lib--clickable ${className}`}
                style={style}
                onClick={onClick}
                aria-label={ariaLabel}
            >
                {children}
            </button>
        );
    }

    return (
        <span className={`span-lib ${className}`} style={style}>
            {children}
        </span>
    );
};
