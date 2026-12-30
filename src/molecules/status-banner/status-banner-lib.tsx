import React from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { IconLibType } from "@/types/icons.types";
import { cn } from "@/_core/utils/cn";

export interface StatusBannerAction {
    text: string;
    icon?: IconLibType;
    onClick: () => void;
}

export interface StatusBannerLibProps {
    /** What applies, in one line (e.g. "Default scale"). */
    label: string;
    /** What it implies for the user. */
    text: string;
    /** Accent border and tag: a user's choice, rather than the default value. */
    highlighted?: boolean;
    /** Button on the right (e.g. go back to the default value). */
    action?: StatusBannerAction;
    className?: string;
}

/**
 * StatusBannerLib
 * Banner saying which setting applies and that it can be changed (`role="status"`:
 * a change is announced to screen readers), with an optional action.
 */
export function StatusBannerLib({ label, text, highlighted = false, action, className }: StatusBannerLibProps) {
    return (
        <div className={cn("status-banner", highlighted && "status-banner--chosen", className)} role="status">
            <div className="min-w-0">
                <p className="status-banner__label">{label}</p>
                <p className="status-banner__text">{text}</p>
            </div>
            {action && <ButtonLib text={action.text} icon={action.icon} variant="secondary" size="small" onClick={action.onClick} />}
        </div>
    );
}
