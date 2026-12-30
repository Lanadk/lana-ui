import React from "react";

export type BaseProps = {
    /** Badge text */
    text: string;
};

export type VariantProps = BaseProps & {
    /** Badge colors (default: primary). */
    variant?: 'primary' | 'secondary' | 'tertiary';
    className?: never;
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
                                                  }) => {
    // Custom badge: colors passed through `style`, no variant class.
    const isCustom = !!style;

    return (
        <span
            className={
                isCustom
                    ? `badge-lib`
                    : `badge-lib badge-lib--${variant}`
            }
            style={style}
        >
            {text}
        </span>
    );
}