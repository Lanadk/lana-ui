import React from 'react';
import { cn } from "@/_core/utils/cn";

export interface ToggleSwitchLibProps {
    className?: string;
    /** Toggle state (on or off) */
    isActive: boolean;
    /** Callback on toggle */
    onToggle: () => void;
    /** Optional label shown next to the toggle (on the right) */
    label?: string;
    /** Toggle size */
    size?: 'small' | 'medium';
}

export const ToggleSwitchLib: React.FC<ToggleSwitchLibProps> = ({ className,
                                                                    isActive,
                                                                    onToggle,
                                                                    label,
                                                                    size = 'medium'
                                                                }) => {
    return (
        <div className={cn("toggle-switch-wrapper", className)}>
            <button
                type="button"
                role="switch"
                aria-checked={isActive}
                className={`toggle-switch toggle-switch--${size} ${isActive ? 'toggle-switch--active' : ''}`}
                onClick={onToggle}
            >
                <span className={`toggle-switch__slider toggle-switch__slider--${size}`} />
            </button>
            {label && <span className="toggle-switch__label">{label}</span>}
        </div>
    );
};