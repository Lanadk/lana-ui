import React from "react";
import { AvatarLib } from "@/atoms/avatar/avatar-lib";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export interface PersonLibProps {
    name: string;
    /** Name to take the initials from when `name` also holds a title or a role. */
    avatarName?: string;
    avatarSrc?: string | null;
    /** Affiliation, under the name (team, department…). */
    tag?: string | null;
    /** Color of the `tag` dot. */
    tagColor?: string;
    className?: string;
}

/** Photo (or initials), name and affiliation of a person. */
export function PersonLib({ name, avatarName, avatarSrc, tag, tagColor, className }: Readonly<PersonLibProps>) {
    return (
        <span className={cn("person-lib", className)}>
            {/* Decorative: the name is written next to it. */}
            <span aria-hidden="true">
                <AvatarLib src={avatarSrc ?? undefined} name={avatarName ?? name} size="medium" />
            </span>
            <span className="person-lib__identity">
                <span className="person-lib__name">{name}</span>
                {tag && (
                    <span className="person-lib__tag" style={{ "--person-tag-color": safeColor(tagColor) } as React.CSSProperties}>{tag}</span>
                )}
            </span>
        </span>
    );
}

export interface PersonListLibProps {
    people: (PersonLibProps & { id: string })[];
    /** People not shown, e.g. “+4”. */
    more?: string;
    /** Accessible name of the list. */
    ariaLabel: string;
    className?: string;
}

/** People side by side, wrapping when space is short. */
export function PersonListLib({ people, more, ariaLabel, className }: Readonly<PersonListLibProps>) {
    return (
        <span className={cn("person-list-lib", className)} role="list" aria-label={ariaLabel}>
            {people.map(({ id, ...person }) => (
                <span key={id} role="listitem">
                    <PersonLib {...person} />
                </span>
            ))}
            {more && <span role="listitem" className="person-list-lib__more">{more}</span>}
        </span>
    );
}
