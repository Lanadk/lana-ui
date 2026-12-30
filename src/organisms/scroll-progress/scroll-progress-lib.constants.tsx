"use client"

import React from "react";
import { ScrollProgressLib } from "@/organisms/scroll-progress/scroll-progress-lib";

export const SCROLL_PROGRESS_CODE = `<ScrollProgressLib
    sections={[
        { id: "home", label: "Home" },
        { id: "news", label: "News" },
        { id: "explorer", label: "Explorer" },
    ]}
/>

<section id="home">…</section>
<section id="news">…</section>
<section id="explorer">…</section>
`;

const SECTIONS_DEMO = [
    { id: "scroll-progress-demo-1", label: "First section" },
    { id: "scroll-progress-demo-2", label: "Second section" },
    { id: "scroll-progress-demo-3", label: "Third section" },
];

export const getScrollProgressSections = () => [
    {
        title: "Follow the reading",
        description: "One dot per section: hover it to read its name, click to go there. The bar is stuck to the edge of the screen by default; `fixed={false}` leaves it in the page, as here.",
        code: SCROLL_PROGRESS_CODE,
        component: (
            <div className="flex items-start gap-6">
                <ScrollProgressLib sections={SECTIONS_DEMO} fixed={false} />
                <div className="flex flex-1 flex-col gap-3">
                    {SECTIONS_DEMO.map(({ id, label }) => (
                        <div key={id} id={id} className="rounded-lg border border-main bg-surface-2 p-4 text-sm">
                            {label}
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
];
