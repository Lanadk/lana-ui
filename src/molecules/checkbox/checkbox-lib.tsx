import React from 'react';
import { cn } from "@/_core/utils/cn";

export interface CheckboxLibProps {
    className?: string;
    /** Checkbox state */
    isChecked: boolean;
    /** Callback on click */
    onToggle: () => void;
    /** Optional label shown to the right of the box */
    label?: string;
    /** Accessible name when no label is shown. */
    ariaLabel?: string;
    /** Disabled state */
    disabled?: boolean;
}

export const CheckboxLib: React.FC<CheckboxLibProps> = ({ className,
                                                              isChecked,
                                                              onToggle,
                                                              label,
                                                              ariaLabel,
                                                              disabled = false,
                                                          }) => {
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={isChecked}
            aria-label={ariaLabel}
            disabled={disabled}
            className={cn("checkbox-lib", isChecked && "checkbox-lib--checked", className)}
            onClick={onToggle}
        >
            <span className="checkbox-lib__box">
                {isChecked && (
                    <svg className="checkbox-lib__check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )}
            </span>
            {label && <span className="checkbox-lib__label">{label}</span>}
        </button>
    );
};
