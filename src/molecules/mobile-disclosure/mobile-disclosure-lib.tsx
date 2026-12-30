"use client";

import React, { useId, useState } from "react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface MobileDisclosureLibProps {
    children: React.ReactNode;
    /** Replace the button labels. */
    showLabel?: string;
    hideLabel?: string;
    className?: string;
}

/** Content folded behind a button on small screens, always open and without a button from `lg` up. */
export function MobileDisclosureLib({ children, showLabel, hideLabel, className }: Readonly<MobileDisclosureLibProps>) {
    const [open, setOpen] = useState(false);
    const id = useId();
    const labels = useLanaLabels().mobileDisclosure;
    return (
        <div className={cn("flex flex-col", className)}>
            <BareButtonLib aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="self-start text-xs font-medium text-accent lg:hidden">
                {open ? (hideLabel ?? labels.hide) : (showLabel ?? labels.show)}
            </BareButtonLib>
            <div id={id} className={cn(!open && "hidden lg:block")}>{children}</div>
        </div>
    );
}
