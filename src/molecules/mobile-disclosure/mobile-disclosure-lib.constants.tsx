import React from "react";
import { MobileDisclosureLib } from "@/molecules/mobile-disclosure/mobile-disclosure-lib";

export const getMobileDisclosureSections = () => [
    {
        title: "Folded below 1024 px, open above",
        code: `<MobileDisclosureLib><p>The details…</p></MobileDisclosureLib>`,
        component: <MobileDisclosureLib><p className="pt-2 text-sm">The details, visible right away on large screens.</p></MobileDisclosureLib>,
    },
];
