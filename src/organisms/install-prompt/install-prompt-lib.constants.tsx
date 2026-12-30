import React from "react";
import { AppWindow, Share, SquarePlus } from "lucide-react";
import { InstallPromptLib } from "@/organisms/install-prompt/install-prompt-lib";
import { DeviceFrameLib } from "@/molecules/device-frame/device-frame-lib";

const CODE_IPHONE = `<InstallPromptLib
  icon={<AppWindow size={52} aria-hidden />}
  title="Install My app"
  description="Open it from your home screen, full screen, like an app."
  steps={[
    <>Tap <Share className="install-prompt-lib__ui-icon" /><strong>Share</strong></>,
    <>Choose <SquarePlus className="install-prompt-lib__ui-icon" /><strong>Add to Home Screen</strong></>,
    <>Tap <strong>Add</strong>, top right</>,
  ]}
  pointsDown
  onDismiss={dismiss}
/>
`;

const CODE_ANDROID = `<InstallPromptLib
  icon={<AppWindow size={52} aria-hidden />}
  title="Install My app"
  description="Open it from your home screen, full screen, like an app."
  action={{ label: "Install the app", onClick: install }}
  onDismiss={dismiss}
/>
`;

const icon = <AppWindow size={52} aria-hidden />;
const description = "Open it from your home screen, full screen, like an app.";
const noop = () => {};
const uiIcon = "install-prompt-lib__ui-icon";

const IPHONE_STEPS: React.ReactNode[] = [
    <>Tap <Share className={uiIcon} aria-hidden="true" /><strong>Share</strong> (in the <strong>⋯</strong> menu if it is not visible)</>,
    <>Choose <SquarePlus className={uiIcon} aria-hidden="true" /><strong>Add to Home Screen</strong></>,
    <>Tap <strong>Add</strong>, top right</>,
];

/** The banner as it appears on the site: at the bottom of the screen, above the page. */
const OnPhone = ({ children }: { children: React.ReactNode }) => (
    <DeviceFrameLib device="phone" style={{ "--device-width": "340px" } as React.CSSProperties}>
        <div className="relative flex h-full min-h-[600px] flex-col gap-3 p-4">
            <p className="text-lg font-bold">Articles</p>
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-lg border border-main bg-surface-2 p-3 text-sm">Article {i}</div>
            ))}
            <div className="absolute inset-x-0 bottom-0 px-2 pb-3">{children}</div>
        </div>
    </DeviceFrameLib>
);

export const getInstallPromptSections = () => [
    {
        title: "On an iPhone",
        description: "Safari has no install button: `steps` explains what to do and `pointsDown` shows where the Share button is.",
        code: CODE_IPHONE,
        component: (
            <OnPhone>
                <InstallPromptLib icon={icon} title="Install My app" description={description} steps={IPHONE_STEPS} pointsDown onDismiss={noop} />
            </OnPhone>
        ),
    },
    {
        title: "On Android",
        description: "With `action`, a button starts the installation. Call the `beforeinstallprompt` event you kept.",
        code: CODE_ANDROID,
        component: (
            <OnPhone>
                <InstallPromptLib
                    icon={icon}
                    title="Install My app"
                    description={description}
                    action={{ label: "Install the app", onClick: noop }}
                    onDismiss={noop}
                />
            </OnPhone>
        ),
    },
];
