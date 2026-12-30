import React from 'react';
import {IconLibType} from "@/types/icons.types";

/** Native attributes, listeners and `ref` go to the `<button>` (e.g. `aria-expanded`, or the listeners of TooltipLib). */
export interface ButtonLibProps extends Omit<React.ComponentPropsWithRef<"button">, "children"> {
    /** Button text */
    text?: string;
    /** Icon left of the text (optional) */
    icon?: IconLibType;
    /** Visual variant of the button */
    variant?: 'primary' | 'secondary' | 'tertiary';
    /** Button size */
    size?: 'small' | 'medium' | 'large';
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
                                                        type="button",
                                                        ariaLabel,
                                                        ariaDescribedBy,
                                                        className = "",
                                                        ...props
                                                    }) => {
    return (
        <button
            {...props}
            type={type}
            className={`gap-2 btn-lib btn-lib--${variant} btn-lib--${size} ${className}`.trim()}
            aria-label={ariaLabel ?? props["aria-label"]}
            aria-describedby={[ariaDescribedBy, props["aria-describedby"]].filter(Boolean).join(" ") || undefined}
        >
            {Icon && <span><Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20}/></span>}
            {text && <span>{text}</span>}
        </button>
    );
};