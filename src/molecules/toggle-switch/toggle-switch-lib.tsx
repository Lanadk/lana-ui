"use client";

import React, { useId } from 'react';
import { cn } from "@/_core/utils/cn";

export interface ToggleSwitchLibProps {
    className?: string;
    /** Toggle state (on or off) */
    isActive: boolean;
    /** Callback on toggle */
    onToggle: () => void;
    /** Optional label shown next to the toggle (on the right) */
    label?: string;
    /** Accessible name when no label is shown. */
    ariaLabel?: string;
    /** Disabled state */
    disabled?: boolean;
    /** Toggle size */
    size?: 'small' | 'medium';
}

export const ToggleSwitchLib: React.FC<ToggleSwitchLibProps> = ({ className,
                                                                    isActive,
                                                                    onToggle,
                                                                    label,
                                                                    ariaLabel,
                                                                    disabled = false,
                                                                    size = 'medium'
                                                                }) => {
    const id = useId();
    return (
        <div className={cn("toggle-switch-wrapper", className)}>
            <button
                id={id}
                type="button"
                role="switch"
                aria-checked={isActive}
                aria-label={ariaLabel}
                disabled={disabled}
                className={`toggle-switch toggle-switch--${size} ${isActive ? 'toggle-switch--active' : ''}`}
                onClick={onToggle}
            >
                <span className={`toggle-switch__slider toggle-switch__slider--${size}`} />
            </button>
            {label && <label htmlFor={id} className="toggle-switch__label">{label}</label>}
        </div>
    );
};