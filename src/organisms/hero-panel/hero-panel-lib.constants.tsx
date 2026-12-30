import React from "react";
import { Mic } from "lucide-react";
import { HeroPanelLib } from "@/organisms/hero-panel/hero-panel-lib";

export const getHeroPanelSections = () => [
    {
        title: "Header of a page",
        description: "`title` is the `h1` of the page, `eyebrow` its section. `color` tints the banner.",
        code: `<HeroPanelLib eyebrow="Section" icon={Mic} title="Page title" color="var(--lana-chart-1)">…</HeroPanelLib>`,
        component: (
            <HeroPanelLib eyebrow="Section" icon={Mic} title="Page title" color="var(--lana-chart-1)">
                <p>A sentence that belongs to the header.</p>
            </HeroPanelLib>
        ),
    },
];
