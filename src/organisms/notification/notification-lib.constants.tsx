"use client";

import React from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { NotificationLib, useNotifications } from "@/organisms/notification/notification-lib";

const noop = () => {};

const CODE_SETUP = `// Once, in the root layout
<NotificationProvider>{children}</NotificationProvider>

// In a component
const { notify } = useNotifications();
notify({ message: "Could not load the categories.", variant: "error",
         action: { label: "Retry", onClick: retry } });
`;

const CODE_VARIANTS = `<NotificationLib notification={{ id: 1, message: "…", variant: "error", duration: 0 }} onDismiss={dismiss} />
// variant : "error" | "warning" | "success" | "info"
`;

/** Buttons that trigger real notifications (root layout provider). */
function NotifyDemo() {
    const { notify } = useNotifications();
    return (
        <div className="flex flex-wrap gap-2">
            <ButtonLib
                text="Error with Retry"
                size="small"
                onClick={() => notify({
                    message: "Could not load the categories.",
                    variant: "error",
                    action: { label: "Retry", onClick: noop },
                })}
            />
            <ButtonLib
                text="Warning"
                size="small"
                variant="secondary"
                onClick={() => notify({ message: "The available categories could not be checked.", variant: "warning" })}
            />
            <ButtonLib
                text="Success"
                size="small"
                variant="tertiary"
                onClick={() => notify({ message: "Reference saved.", variant: "success" })}
            />
        </div>
    );
}

const sample = (id: number, variant: "error" | "warning" | "success" | "info", message: string, withAction = false) => (
    <NotificationLib
        notification={{ id, variant, message, duration: 0, action: withAction ? { label: "Retry", onClick: noop } : undefined }}
        onDismiss={noop}
    />
);

export const getNotificationSections = () => [
    {
        title: "Send a notification",
        description: "Try the buttons: the message shows at the bottom of the screen, then leaves by itself. It stays while the mouse or the focus is on it.",
        code: CODE_SETUP,
        component: <NotifyDemo />,
    },
    {
        title: "Variants",
        description: "Four tones. An error is announced at once by screen readers, the others wait for their turn.",
        code: CODE_VARIANTS,
        component: (
            <div className="flex max-w-sm flex-col gap-2">
                {sample(1, "error", "Could not load the categories.", true)}
                {sample(2, "warning", "The available categories could not be checked.")}
                {sample(3, "success", "Reference saved.")}
                {sample(4, "info", "New data available.")}
            </div>
        ),
    },
];
