import React from "react";
import { MobileDisclosureLib } from "@/molecules/mobile-disclosure/mobile-disclosure-lib";

export const getMobileDisclosureSections = () => [
    {
        title: "Folded below 1024 px, open above",
        description: "Shrink the window below 1024 px: a button appears and the content folds. Above, the content is simply there.",
        code: `<MobileDisclosureLib><p>The details…</p></MobileDisclosureLib>`,
        component: <MobileDisclosureLib><p className="pt-2 text-sm">The details, visible right away on large screens.</p></MobileDisclosureLib>,
    },
];
