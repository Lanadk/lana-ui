import React from "react";
import { AvatarLib } from "@/atoms/avatar/avatar-lib";
import { cn } from "@/_core/utils/cn";

export interface QuoteLibProps {
    /** The words quoted, without quotation marks: the component adds those of the page language. */
    children: React.ReactNode;
    author: string;
    /** Portrait of the author (default: their initials). */
    avatarSrc?: string | null;
    /** After the author: a role, a date, a link to the source. */
    source?: React.ReactNode;
    className?: string;
}

/** Someone's words, with their portrait and where they come from. */
export function QuoteLib({ children, author, avatarSrc, source, className }: Readonly<QuoteLibProps>) {
    return (
        <figure className={cn("quote-lib", className)}>
            {/* Decorative: the author is named below. */}
            <span aria-hidden="true">
                <AvatarLib src={avatarSrc ?? undefined} name={author} size="large" />
            </span>
            <div className="quote-lib__body">
                <blockquote className="quote-lib__text"><q>{children}</q></blockquote>
                <figcaption className="quote-lib__caption">
                    <span className="quote-lib__author">{author}</span>
                    {source && <span>{source}</span>}
                </figcaption>
            </div>
        </figure>
    );
}
