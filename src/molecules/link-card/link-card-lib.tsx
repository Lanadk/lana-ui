import React from "react";
import { safeHref } from "@/_core/utils/safe-href";
import { ArrowRight } from "lucide-react";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export interface LinkCardLibProps {
    href: string;
    title: string;
    /** Small line under the title (a date, a category). */
    subtitle?: React.ReactNode;
    /** Under the title and subtitle: a person, portraits, an image. */
    media?: React.ReactNode;
    description?: React.ReactNode;
    /** In the footer, on the left (a badge, a counter). */
    footer?: React.ReactNode;
    /** In the footer, on the right, followed by an arrow. */
    action?: string;
    /** Link component of the application (routing without a reload); defaults to `<a>`. */
    linkAs?: React.ElementType;
    /** Color edge on the side (a category, a state). */
    color?: string;
    className?: string;
}

/** A fully clickable card. */
export function LinkCardLib({
    href, title, subtitle, media, description, footer, action, linkAs: Anchor = "a", color: requestedColor, className,
}: Readonly<LinkCardLibProps>) {
    const color = safeColor(requestedColor);
    return (
        <Anchor
            href={safeHref(href) ?? "#"}
            className={cn("link-card-lib", color && "link-card-lib--accent", className)}
            style={color ? ({ "--link-card-color": color } as React.CSSProperties) : undefined}
        >
            <span className="link-card-lib__title">{title}</span>
            {subtitle && <span className="link-card-lib__subtitle">{subtitle}</span>}
            {media}
            {description && <span className="link-card-lib__description">{description}</span>}
            {(footer || action) && (
                <span className="link-card-lib__footer">
                    <span>{footer}</span>
                    {action && (
                        <span className="link-card-lib__action">
                            {action} <ArrowRight aria-hidden="true" size={14} />
                        </span>
                    )}
                </span>
            )}
        </Anchor>
    );
}
