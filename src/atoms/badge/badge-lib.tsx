import React from "react";
import { cn } from "@/_core/utils/cn";

export type BaseProps = {
    /** Badge text */
    text: string;
    className?: string;
};

export type VariantProps = BaseProps & {
    /** Badge colors (default: primary). */
    variant?: 'primary' | 'secondary' | 'tertiary';
    style?: never;
};

export type CustomProps = BaseProps & {
    style?: React.CSSProperties;
    variant?: never;
};

export type BadgeLibProps = VariantProps | CustomProps;


export const BadgeLib: React.FC<BadgeLibProps> = ({
                                                      text,
                                                      variant = 'primary',
                                                      style,
                                                      className,
                                                  }) => {
    // Custom badge: colors passed through `style`, no variant class.
    const isCustom = !!style;

    return (
        <span
            className={cn("badge-lib", !isCustom && `badge-lib--${variant}`, className)}
            style={style}
        >
            {text}
        </span>
    );
}