import React from "react";
import { Mic } from "lucide-react";
import { HeroPanelLib } from "@/molecules/hero-panel/hero-panel-lib";

export const getHeroPanelSections = () => [
    {
        title: "Header of a page",
        code: `<HeroPanelLib eyebrow="Section" icon={Mic} title="Page title" color="var(--lana-chart-1)">…</HeroPanelLib>`,
        component: (
            <HeroPanelLib eyebrow="Section" icon={Mic} title="Page title" color="var(--lana-chart-1)">
                <p>A sentence that belongs to the header.</p>
            </HeroPanelLib>
        ),
    },
];
