"use client";

import React from "react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { ArrowDown, X } from "lucide-react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { cn } from "@/_core/utils/cn";

export interface InstallPromptLibProps {
    /** App icon (square image). */
    icon: React.ReactNode;
    title: string;
    /** What installing brings, in one sentence. */
    description: React.ReactNode;
    /** Steps to follow when the user installs it themselves (iPhone): numbered list. */
    steps?: React.ReactNode[];
    /** Install button, when the browser can install in one tap (Android). */
    action?: { label: string; onClick: () => void };
    /** Animated arrow under the banner, towards a browser command at the bottom of the screen (Share on iPhone). */
    pointsDown?: boolean;
    onDismiss: () => void;
    /** Accessible name of the close button. */
    dismissLabel?: string;
    className?: string;
}

/**
 * Suggestion to install the site as an app. Not positioned:
 * the caller places it (at the bottom of the screen, in a demo…).
 * `role="region"` named by its title, not `alert`: it must not
 * interrupt a screen reader when it appears.
 */
export const InstallPromptLib: React.FC<InstallPromptLibProps> = ({
    icon,
    title,
    description,
    steps,
    action,
    pointsDown = false,
    onDismiss,
    dismissLabel,
    className,
}) => {
    const titleId = React.useId();
    const defaultDismiss = useLanaLabels().installPrompt.dismiss;
    dismissLabel ??= defaultDismiss;

    return (
        <section role="region" aria-labelledby={titleId} className={cn("install-prompt-lib", className)}>
            <div className="install-prompt-lib__card">
                <div className="install-prompt-lib__header">
                    <span className="install-prompt-lib__icon" aria-hidden="true">{icon}</span>
                    <div className="install-prompt-lib__heading">
                        <p id={titleId} className="install-prompt-lib__title">{title}</p>
                        <p className="install-prompt-lib__description">{description}</p>
                    </div>
                    <button type="button" className="install-prompt-lib__close" aria-label={dismissLabel} onClick={onDismiss}>
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>

                {steps && steps.length > 0 && (
                    <ol className="install-prompt-lib__steps">
                        {steps.map((step, index) => (
                            <li key={index} className="install-prompt-lib__step">
                                <span className="install-prompt-lib__step-number" aria-hidden="true">{index + 1}</span>
                                <span>{step}</span>
                            </li>
                        ))}
                    </ol>
                )}

                {action && (
                    <div className="install-prompt-lib__action">
                        <ButtonLib text={action.label} onClick={action.onClick} />
                    </div>
                )}
            </div>

            {pointsDown && (
                <span className="install-prompt-lib__pointer" aria-hidden="true">
                    <ArrowDown className="h-7 w-7" strokeWidth={2.5} />
                </span>
            )}
        </section>
    );
};
