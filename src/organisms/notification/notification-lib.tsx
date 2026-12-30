"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export type NotificationVariant = "error" | "warning" | "success" | "info";

export type NotificationInput = {
    message: string;
    variant?: NotificationVariant;
    /** Offered action (e.g. "Retry"); the notification closes after the click. */
    action?: { label: string; onClick: () => void };
    /** Display duration in ms (0: stays until closed). Default 6 s, 10 s with an action. */
    duration?: number;
};

export type Notification = Required<Pick<NotificationInput, "message" | "variant">> &
    Pick<NotificationInput, "action"> & { id: number; duration: number };

type NotificationContextValue = {
    /** Returns the id to give to `dismiss`; for a message already shown, the id of its notification. */
    notify: (input: NotificationInput) => number;
    dismiss: (id: number) => void;
};

const NotificationContext = createContext<NotificationContextValue>({
    notify: () => -1,
    dismiss: () => {},
});

/** Notify from any component under `NotificationProvider`. Without a provider: no effect. */
export const useNotifications = () => useContext(NotificationContext);

export const DEFAULT_NOTIFICATION_DURATION_MS = 6_000;
export const ACTION_NOTIFICATION_DURATION_MS = 10_000;

/**
 * Temporary notification ("toast"): a background failure, a
 * confirmation. For content that fails to show, prefer ErrorStateLib,
 * in place of the content.
 *
 * Accessibility: `aria-live` region (assertive for an error, polite otherwise);
 * auto-dismiss is paused on hover and keyboard focus.
 */
export function NotificationLib({
    notification,
    onDismiss,
    className,
}: {
    notification: Notification;
    onDismiss: (id: number) => void;
    className?: string;
}) {
    const { id, message, variant, action, duration } = notification;
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (duration <= 0 || paused) return;
        const timer = setTimeout(() => onDismiss(id), duration);
        return () => clearTimeout(timer);
    }, [id, duration, paused, onDismiss]);
    const closeLabel = useLanaLabels().notification.close;

    return (
        <div
            className={cn(`notification-lib__toast notification-lib__toast--${variant}`, className)}
            role={variant === "error" ? "alert" : "status"}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <span className="notification-lib__message">{message}</span>
            {action && (
                <button
                    type="button"
                    className="notification-lib__action"
                    onClick={() => {
                        action.onClick();
                        onDismiss(id);
                    }}
                >
                    {action.label}
                </button>
            )}
            <button
                type="button"
                className="notification-lib__close"
                aria-label={closeLabel}
                onClick={() => onDismiss(id)}
            >
                ✕
            </button>
        </div>
    );
}

/** Stack of displayed notifications, at the bottom right of the screen. */
export function NotificationStackLib({
    notifications,
    onDismiss,
}: {
    notifications: Notification[];
    onDismiss: (id: number) => void;
}) {
    return (
        <div className="notification-lib" aria-live="polite" aria-relevant="additions">
            {notifications.map((n) => (
                <NotificationLib key={n.id} notification={n} onDismiss={onDismiss} />
            ))}
        </div>
    );
}

/** To place once, high in the tree (root layout). */
export function NotificationProvider({ children }: { children: React.ReactNode }) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const nextId = useRef(1);
    // Up to date between two renders: `notify` must know at once what is already shown.
    const shown = useRef<Notification[]>([]);

    const update = useCallback((list: Notification[]) => {
        shown.current = list;
        setNotifications(list);
    }, []);

    const dismiss = useCallback((id: number) => update(shown.current.filter((n) => n.id !== id)), [update]);

    const notify = useCallback((input: NotificationInput) => {
        // No duplicates: a message already shown is not stacked a second time.
        const existing = shown.current.find((n) => n.message === input.message);
        if (existing) return existing.id;

        const id = nextId.current++;
        const duration = input.duration ?? (input.action ? ACTION_NOTIFICATION_DURATION_MS : DEFAULT_NOTIFICATION_DURATION_MS);
        const notification: Notification = {
            id,
            message: input.message,
            variant: input.variant ?? "info",
            action: input.action,
            duration,
        };
        update([...shown.current, notification]);
        return id;
    }, [update]);

    const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss]);

    return (
        <NotificationContext.Provider value={value}>
            {children}
            <NotificationStackLib notifications={notifications} onDismiss={dismiss} />
        </NotificationContext.Provider>
    );
}
