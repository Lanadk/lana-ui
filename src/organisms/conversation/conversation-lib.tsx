"use client";

import React, { Fragment, useState } from "react";
import { AvatarLib } from "@/atoms/avatar/avatar-lib";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { safeHref } from "@/_core/utils/safe-href";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { useExceedsLines } from "@/_core/hooks/use-exceeds-lines";
import { splitMatches } from "@/_core/utils/split-matches";
import { cn } from "@/_core/utils/cn";
import { safeColor } from "@/_core/utils/safe-color";

export interface ConversationMessage {
    id: string;
    author: string;
    /** Identifies the person when `author` changes from one message to the next; defaults to `author`. */
    authorKey?: string;
    /** Name to take the initials from; defaults to `author`. */
    avatarName?: string;
    avatarSrc?: string | null;
    /** Page of the author, on their name. */
    href?: string;
    tag?: string | null;
    tagColor?: string;
    text: string;
    /** `text` split into parts, to set some passages back (`aside`). */
    segments?: { text: string; aside: boolean }[];
    /** Part of the exchange: a heading announces each change. */
    section?: string | null;
    /** Colored bubble on the right, like a sent message. */
    outgoing?: boolean;
}

export interface ConversationLibProps {
    messages: ConversationMessage[];
    /** Centered line at the top of the thread (a date). */
    caption?: string;
    /** Messages shown at once. */
    pageSize?: number;
    /** Searched word: highlighted; the whole thread is then shown and unfolded. */
    highlight?: string;
    /** Without the participants' portraits at the top. */
    hideHeader?: boolean;
    /** Link component of the application; defaults to `<a>`. */
    linkAs?: React.ElementType;
    className?: string;
}

/** Lines of a clamped message (see `.message-lib__text--clamped`). */
const CLAMPED_LINES = 6;
/** Portraits shown at the top. */
const HEADER_AVATARS = 5;

const keyOf = (message: ConversationMessage) => message.authorKey ?? message.author;

function Avatar({ message }: Readonly<{ message: ConversationMessage }>) {
    return (
        // Decorative: the name is written next to it.
        <span aria-hidden="true">
            <AvatarLib src={message.avatarSrc ?? undefined} name={message.avatarName ?? message.author} size="small" />
        </span>
    );
}

function Highlighted({ text, query }: Readonly<{ text: string; query: string }>) {
    return splitMatches(text, query).map((part, i) => (part.match
        ? <mark key={i} className="message-lib__mark">{part.text}</mark>
        : <Fragment key={i}>{part.text}</Fragment>));
}

type BubbleProps = Readonly<{
    message: ConversationMessage; first: boolean; last: boolean; linkAs: React.ElementType; highlight: string;
}>;

function Bubble({ message, first, last, linkAs: Anchor, highlight }: BubbleProps) {
    const labels = useLanaLabels().conversation;
    // null: not chosen yet, the message is open for the duration of a search.
    const [choice, setChoice] = useState<{ highlight: string; open: boolean } | null>(null);
    const open = choice?.highlight === highlight ? choice.open : highlight.trim() !== "";
    const [textRef, long] = useExceedsLines(CLAMPED_LINES);

    return (
        <li className={cn("message-lib", message.outgoing && "message-lib--outgoing", last && "message-lib--last")}>
            <span className="message-lib__avatar">{last && <Avatar message={message} />}</span>
            <div className="message-lib__column">
                {first && (
                    <span className="message-lib__author">
                        <span className="message-lib__author-avatar"><Avatar message={message} /></span>
                        {safeHref(message.href)
                            ? <Anchor href={safeHref(message.href)} className="message-lib__link">{message.author}</Anchor>
                            : message.author}
                        {message.tag && (
                            <span className="person-lib__tag" style={{ "--person-tag-color": safeColor(message.tagColor) } as React.CSSProperties}>
                                {message.tag}
                            </span>
                        )}
                    </span>
                )}
                <div className="message-lib__bubble">
                    <p ref={textRef} data-match-folded={long && !open ? "" : undefined} className={cn("message-lib__text", !open && "message-lib__text--clamped")}>
                        {(message.segments ?? [{ text: message.text, aside: false }]).map((s, i) => (
                            <span key={i} className={s.aside ? "message-lib__aside" : undefined}>
                                <Highlighted text={s.text} query={highlight} />
                            </span>
                        ))}
                    </p>
                    {long && (
                        <BareButtonLib className="message-lib__more" aria-expanded={open} onClick={() => setChoice({ highlight, open: !open })}>
                            {open ? labels.readLess : labels.readMore}
                        </BareButtonLib>
                    )}
                </div>
            </div>
        </li>
    );
}

/** An exchange shown as a messaging app: received on the left, sent on the right. */
export function ConversationLib({
    messages, caption, pageSize = 20, hideHeader = false, highlight = "", linkAs = "a", className,
}: Readonly<ConversationLibProps>) {
    const labels = useLanaLabels().conversation;
    const [visible, setVisible] = useState(pageSize);
    // A highlighted passage must not stay hidden behind “Show more”.
    const shown = highlight.trim() ? messages.length : visible;
    const remaining = messages.length - shown;
    const participants = [...new Map(messages.map((m) => [keyOf(m), m])).values()];
    const follows = (a: ConversationMessage, b: ConversationMessage | undefined) =>
        b !== undefined && keyOf(a) === keyOf(b) && a.section === b.section;

    return (
        <div className={cn("conversation-lib", hideHeader && "conversation-lib--bare", className)}>
            {!hideHeader && (
                <div className="conversation-lib__header">
                    <span className="conversation-lib__avatars">
                        {participants.slice(0, HEADER_AVATARS).map((m) => <Avatar key={m.id} message={m} />)}
                    </span>
                    <span>{labels.participants(participants.length)}</span>
                </div>
            )}
            {caption && <p className="conversation-lib__caption">{caption}</p>}
            <ol className="conversation-lib__thread">
                {messages.slice(0, shown).map((message, i) => (
                    <Fragment key={message.id}>
                        {message.section && message.section !== messages[i - 1]?.section && (
                            <li className="conversation-lib__section"><h2>{message.section}</h2></li>
                        )}
                        <Bubble
                            message={message}
                            first={!follows(message, messages[i - 1])}
                            last={!follows(message, messages[i + 1])}
                            linkAs={linkAs}
                            highlight={highlight}
                        />
                    </Fragment>
                ))}
            </ol>
            {remaining > 0 && (
                <BareButtonLib className="conversation-lib__next" onClick={() => setVisible(visible + pageSize)}>
                    {labels.showMore(remaining)}
                </BareButtonLib>
            )}
        </div>
    );
}
