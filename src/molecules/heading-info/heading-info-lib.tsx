import React from "react";
import { InfoTipLib } from "@/molecules/info-tip/info-tip-lib";
import { IconLibType } from "@/types/icons.types";
import { cn } from "@/_core/utils/cn";

export interface HeadingInfoLibProps {
    title: string;
    /** Content of the "i" bubble, to the right of the title. */
    info: React.ReactNode;
    /** Accessible name of the bubble button (e.g. "Why choose your own scale?"). */
    infoLabel: string;
    /** Icon before the title. */
    icon?: IconLibType;
    /** Title id, so a section can be labelled by it (`aria-labelledby`). */
    id?: string;
    /** Heading level (default: 3). */
    level?: 2 | 3 | 4;
    className?: string;
}

/**
 * HeadingInfoLib
 * Small-caps block heading, with an info bubble aligned to the
 * right to explain the block without cluttering it.
 */
export function HeadingInfoLib({ title, info, infoLabel, icon: Icon, id, level = 3, className }: HeadingInfoLibProps) {
    const HeadingTag = `h${level}` as const;
    return (
        <header className={cn("heading-info", className)}>
            <HeadingTag id={id} className="heading-info__title">
                {Icon && <Icon aria-hidden="true" size={16} />}
                {title}
            </HeadingTag>
            <InfoTipLib ariaLabel={infoLabel} align="end">
                {info}
            </InfoTipLib>
        </header>
    );
}
