"use client"

import React from "react";
import { ScrollHintLib } from "@/molecules/scroll-hint/scroll-hint-lib";

export const SCROLL_HINT_CODE = `<ScrollHintLib target="next" label="Scroll for more" />

<section id="next">…</section>
`;

export const getScrollHintSections = () => [
    {
        title: "Basic usage (click: smooth scroll to the target)",
        code: SCROLL_HINT_CODE,
        component: (
            <div className="flex flex-col items-center gap-6">
                <ScrollHintLib target="scroll-hint-demo-target" label="Scroll for more" />
                <div id="scroll-hint-demo-target" className="w-full rounded-lg border border-main bg-surface-2 p-4 text-sm">
                    Scroll target
                </div>
            </div>
        ),
    },
];
