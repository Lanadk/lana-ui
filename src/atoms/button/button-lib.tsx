import React from 'react';
import {IconLibType} from "@/types/icons.types";
import { cn } from "@/_core/utils/cn";

interface ButtonLibBaseProps extends Omit<React.ComponentPropsWithRef<"button">, "children" | "aria-label"> {
    /** Icon left of the text (optional) */
    icon?: IconLibType;
    /** Visual variant of the button */
    variant?: 'primary' | 'secondary' | 'tertiary';
    /** Button size */
    size?: 'small' | 'medium' | 'large';
    /** Id of the element that describes the button (e.g. why it is disabled). */
    ariaDescribedBy?: string;
    /** Class added to the variant's classes (a shape specific to a molecule). */
    className?: string;
}

/** A button has a name: its text or, with an icon only, `ariaLabel`. */
type ButtonLibName =
    | {
        /** Button text */
        text: string;
        /** Accessible name, required for a button without text (icon only). */
        ariaLabel?: string;
        "aria-label"?: string;
    }
    | { text?: undefined; ariaLabel: string; "aria-label"?: string }
    | { text?: undefined; ariaLabel?: undefined; "aria-label": string };

/** Native attributes, listeners and `ref` go to the `<button>` (e.g. `aria-expanded`, or the listeners of TooltipLib). */
export type ButtonLibProps = ButtonLibBaseProps & ButtonLibName;

export const ButtonLib: React.FC<ButtonLibProps> = ({
                                                        text,
                                                        icon: Icon,
                                                        variant = 'primary',
                                                        size = 'medium',
                                                        type="button",
                                                        ariaLabel,
                                                        ariaDescribedBy,
                                                        className,
                                                        ...props
                                                    }) => {
    return (
        <button
            {...props}
            type={type}
            className={cn(`gap-2 btn-lib btn-lib--${variant} btn-lib--${size}`, className)}
            aria-label={ariaLabel ?? props["aria-label"]}
            aria-describedby={[ariaDescribedBy, props["aria-describedby"]].filter(Boolean).join(" ") || undefined}
        >
            {Icon && <span aria-hidden="true"><Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20}/></span>}
            {text && <span>{text}</span>}
        </button>
    );
};