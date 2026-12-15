import React from 'react';
import {IconLibType} from "@/types/icons.types";

interface ButtonLibProps {
    /** Button text */
    text?: string;
    /** Icon left of the text (optional) */
    icon?: IconLibType;
    /** Visual variant of the button */
    variant?: 'primary' | 'secondary' | 'tertiary';
    /** Button size */
    size?: 'small' | 'medium' | 'large';
    /** Click callback */
    onClick?: () => void;
    /** Button type */
    type?: "button" | "submit" | "reset";
    /** Disabled mode */
    disabled?: boolean;
    /** Accessible name, required for a button without text (icon only). */
    ariaLabel?: string;
    /** Id of the element that describes the button (e.g. why it is disabled). */
    ariaDescribedBy?: string;
    /** Class added to the variant's classes (a shape specific to a molecule). */
    className?: string;
}

export const ButtonLib: React.FC<ButtonLibProps> = ({
                                                        text,
                                                        icon: Icon,
                                                        variant = 'primary',
                                                        size = 'medium',
                                                        onClick,
                                                        type="button",
                                                        disabled = false,
                                                        ariaLabel,
                                                        ariaDescribedBy,
                                                        className = "",
                                                    }) => {
    return (
        <button
            type={type}
            className={`gap-2 btn-lib btn-lib--${variant} btn-lib--${size} ${className}`.trim()}
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            aria-describedby={ariaDescribedBy}
        >
            {Icon && <span><Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20}/></span>}
            {text && <span>{text}</span>}
        </button>
    );
};