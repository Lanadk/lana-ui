import React from "react";
import { Activity, BarChart3, Users } from "lucide-react";
import {WireBox, WireLabel} from "@/template/debug/wireframe/wire-frame.utils";
import { AnchorMenuLib } from "@/template/sections/anchor-section/anchor-menu-lib";
import { AnchorNavLib } from "@/template/sections/anchor-section/anchor-nav-lib";
import { AnchorSectionProvider } from "@/template/sections/anchor-section/anchor-section-provider";
import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";

const DEMO_NAV_SECTIONS: AnchorSection[] = [
    { id: "demo-audience", label: "Audience", icon: Users },
    { id: "demo-activity", label: "Activity", icon: Activity },
    { id: "demo-reports", label: "Reports", icon: BarChart3 },
];

// Real nav render: the first section is active (no target to scroll to here).
const AnchorNavDemo = () => (
    <div className="w-52">
        <AnchorSectionProvider initialId={DEMO_NAV_SECTIONS[0]?.id}>
            <AnchorNavLib sections={DEMO_NAV_SECTIONS} label="Sections" />
        </AnchorSectionProvider>
    </div>
);

const DEMO_MENU_SECTIONS: AnchorSection[] = [
    { id: "menu-demographics", label: "Demographics", icon: Users },
    {
        id: "menu-activity",
        label: "Activity",
        icon: Activity,
        children: [
            { id: "menu-by-team", label: "By team" },
            { id: "menu-monthly", label: "Month by month" },
        ],
    },
];

// Forced visible on large screens, where it is normally hidden.
const AnchorMenuDemo = () => (
    <div className="w-full max-w-sm">
        <AnchorSectionProvider initialId="menu-by-team">
            <AnchorMenuLib sections={DEMO_MENU_SECTIONS} className="xl:block static" />
        </AnchorSectionProvider>
    </div>
);

const WireframeAnchorLayoutFixHeader = () => (
    <div className="w-full border border-main rounded-lg overflow-hidden" style={{ borderStyle: "dashed" }}>
        <div className="px-4 py-3 border-b border-main" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
            <WireLabel>header (custom) or PageHeaderLib</WireLabel>
        </div>
        <div className="flex gap-0">
            <div className="w-44 shrink-0 border-r border-main p-3" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
                <WireLabel>AnchorNavLib</WireLabel>
            </div>
            <div className="flex-1 p-4 flex flex-col gap-3">
                <WireBox label="fixedBar (e.g. search bar / filters)" height="h-10" />
                <WireBox label="children" height="h-20" />
            </div>
        </div>
    </div>
);


//Wireframes
const WireframeAnchorLayout = () => (
    <div className="w-full border border-main rounded-lg overflow-hidden" style={{ borderStyle: "dashed" }}>
        {/* PageHeader */}
        <div className="px-4 py-3 border-b border-main" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
            <div className="flex items-center gap-2">
                <WireLabel>PageHeaderLib</WireLabel>
                <div className="h-4 w-32 rounded" style={{ backgroundColor: "var(--lana-surface-3)" }} />
            </div>
            <div className="h-2 w-48 rounded mt-1.5" style={{ backgroundColor: "var(--lana-surface-3)" }} />
        </div>

        {/* Layout body */}
        <div className="flex gap-0">
            {/* Aside nav */}
            <div className="w-44 shrink-0 border-r border-main p-3 flex flex-col gap-2" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
                <WireLabel>AnchorNavLib</WireLabel>
                {["Section 1", "Section 2", "Section 3"].map((s, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-2 px-2 py-1.5 rounded text-xs"
                        style={{
                            backgroundColor: i === 0 ? "var(--lana-surface-3)" : "transparent",
                            color: i === 0 ? "var(--lana-accent)" : "var(--lana-subtitle-accent)",
                        }}
                    >
                        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: i === 0 ? "var(--lana-accent)" : "var(--lana-surface-3)" }} />
                        {s}
                    </div>
                ))}
            </div>

            {/* Main content */}
            <div className="flex-1 p-4 flex flex-col gap-4">
                <WireLabel>children (page.tsx)</WireLabel>
                {[1, 2].map((i) => (
                    <div key={i} className="border border-main rounded p-3 flex flex-col gap-2" style={{ borderStyle: "dashed" }}>
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded" style={{ backgroundColor: "var(--lana-surface-3)" }} />
                            <div className="h-3 w-24 rounded" style={{ backgroundColor: "var(--lana-surface-3)" }} />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <WireBox label="Block" height="h-10" />
                            <WireBox label="Block" height="h-10" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const WireframeAnchorSectionBlock = () => (
    <div className="w-full border border-main rounded-lg overflow-hidden" style={{ borderStyle: "dashed" }}>
        <div id="section-anchor" className="p-4 flex flex-col gap-3">
            {/* Header */}
            <div className="flex items-start gap-3 pb-3 border-b border-main" style={{ borderStyle: "dashed" }}>
                <div className="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center" style={{ backgroundColor: "var(--lana-surface-3)" }}>
                    <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "var(--lana-accent)" }} />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <WireLabel>id=&quot;section-id&quot;</WireLabel>
                        <div className="h-3 w-28 rounded" style={{ backgroundColor: "var(--lana-surface-3)" }} />
                    </div>
                    <div className="h-2 w-40 rounded" style={{ backgroundColor: "var(--lana-surface-3)" }} />
                </div>
            </div>

            {/* Grid */}
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 mb-1">
                    <WireLabel>cols=4</WireLabel>
                </div>
                <div className="grid grid-cols-4 gap-2">
                    <WireBox label="colSpan=1" height="h-12" />
                    <WireBox label="colSpan=1" height="h-12" />
                    <div className="col-span-2">
                        <WireBox label="colSpan=2" height="h-12" />
                    </div>
                    <div className="col-span-4">
                        <WireBox label="colSpan=4" height="h-10" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);




const CODE_ANCHOR_LAYOUT = `
"use client";

import { AnchorLayout } from "lana-ui";
import { STATISTICS_SECTIONS } from "./sections.config";

export default function StatisticsLayout({ children }: { children: React.ReactNode }) {
    return (
        <AnchorLayout
            title="Statistics"
            subtitle="Explore the key data..."
            sections={STATISTICS_SECTIONS}
        >
            {children}
        </AnchorLayout>
    );
}`;

const CODE_ANCHOR_SECTION_BLOCK = `
<AnchorSectionBlock
    id="demographics"
    title="Audience profile"
    description="Age, gender, regional breakdown."
    icon={Users}
    cols={4}
>
    {/* blocks here */}
</AnchorSectionBlock>`;

const CODE_ANCHOR_NAV = `
<AnchorSectionProvider initialId={sections[0].id}>
    <AnchorNavLib sections={sections} label="Sections" />
</AnchorSectionProvider>`;

const CODE_ANCHOR_MENU = `
<AnchorLayout sections={sections} mobileMenu>
    {children}
</AnchorLayout>`;

const CODE_ANCHOR_LAYOUT_FIX_HEADER = `
<AnchorLayoutFixHeader
    header={<MyHeader />}
    fixedBar={<FilterBarLib ... />}
    sections={SECTIONS}
>
    {children}
</AnchorLayoutFixHeader>`;

//Section export
export const getAnchorSectionLibSections = () => [
    {
        title: "AnchorLayoutLib — Overall structure",
        description: "Generic layout with a full-width header, sticky anchor navigation on the left and a main content area.",
        code: CODE_ANCHOR_LAYOUT,
        component: <WireframeAnchorLayout />,
    },
    {
        title: "AnchorSectionBlockLib — Section block",
        description: "Section wrapper with HTML anchor, icon + title + description header, and an N-column responsive grid.",
        code: CODE_ANCHOR_SECTION_BLOCK,
        component: <WireframeAnchorSectionBlock />,
    },
    {
        title: "AnchorNavLib — Anchor navigation",
        description: "Real render. On a page, the visible section becomes active while scrolling and a click scrolls to the section. Must be inside an AnchorSectionProvider (provided by the layouts).",
        code: CODE_ANCHOR_NAV,
        component: <AnchorNavDemo />,
    },
    {
        title: "AnchorMenuLib — Table of contents on small screens",
        description: "Below xl, where the side nav disappears: a sticky bar tells where you are and opens the table of contents at the bottom of the screen. Enabled with AnchorLayout's mobileMenu option.",
        code: CODE_ANCHOR_MENU,
        component: <AnchorMenuDemo />,
    },
    {
        title: "AnchorLayoutFixHeader — Variant with a custom header and a fixed bar",
        description: "Like AnchorLayout, with a customizable header and a bar (fixedBar) above the content. Useful for a page with a rich header.",
        code: CODE_ANCHOR_LAYOUT_FIX_HEADER,
        component: <WireframeAnchorLayoutFixHeader />,
    },
];