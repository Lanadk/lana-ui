import React from "react";
import { Activity, BarChart3, Users } from "lucide-react";
import { WireBox, WireLabel } from "@/template/debug/wireframe/wire-frame.utils";
import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";
import { TabSectionProvider } from "@/template/sections/tab-section/tab-section-provider";
import { TabBarLib } from "@/template/sections/tab-section/tab-bar-lib";
import { TabPanelLib } from "@/template/sections/tab-section/tab-panel-lib";

const DEMO_SECTIONS: AnchorSection[] = [
    { id: "demo-tab-audience", label: "Audience", icon: Users },
    { id: "demo-tab-activity", label: "Activity", icon: Activity },
    { id: "demo-tab-activity", label: "Activity", icon: BarChart3 },
];

// Real render: the tab bar and one panel per section.
const TabsDemo = () => (
    <div className="w-full">
        <TabSectionProvider ids={DEMO_SECTIONS.map((s) => s.id)}>
            <TabBarLib sections={DEMO_SECTIONS} label="Demo sections" />
            {DEMO_SECTIONS.map((s) => (
                <TabPanelLib key={s.id} id={s.id}>
                    <WireBox label={`Section “${s.label}”`} height="h-24" />
                </TabPanelLib>
            ))}
        </TabSectionProvider>
    </div>
);

const WireframeTabLayout = () => (
    <div className="w-full border border-main rounded-lg overflow-hidden" style={{ borderStyle: "dashed" }}>
        <div className="px-4 py-3 border-b border-main" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
            <WireLabel>header (custom) or PageHeaderLib — always visible</WireLabel>
        </div>
        <div className="px-4 pt-3 flex gap-4 border-b border-main" style={{ borderStyle: "dashed" }}>
            {["Section 1", "Section 2", "Section 3"].map((s, i) => (
                <div
                    key={s}
                    className="pb-2 text-xs font-semibold"
                    style={{
                        color: i === 0 ? "var(--lana-accent)" : "var(--lana-subtitle-accent)",
                        boxShadow: i === 0 ? "inset 0 -2px 0 var(--lana-accent)" : undefined,
                    }}
                >
                    {s}
                </div>
            ))}
        </div>
        <div className="p-4 flex flex-col gap-2">
            <WireLabel>TabPanelLib of the open tab, full width (the others are hidden)</WireLabel>
            <div className="grid grid-cols-4 gap-2">
                <WireBox label="Block" height="h-10" />
                <WireBox label="Block" height="h-10" />
                <WireBox label="Block" height="h-10" />
                <WireBox label="Block" height="h-10" />
            </div>
        </div>
    </div>
);

const CODE_TAB_LAYOUT = `
<TabLayout header={<ProfileHeader identity={identity} />} sections={SECTIONS} tabsLabel="Profile page">
    {SECTIONS.map((section) => (
        <TabPanelLib key={section.id} id={section.id}>
            <SectionBlockLoader section={section} params={params} />
        </TabPanelLib>
    ))}
</TabLayout>`;

const CODE_TAB_BAR = `
<TabSectionProvider ids={sections.map((s) => s.id)}>
    <TabBarLib sections={sections} label="Sections" />
    {sections.map((s) => (
        <TabPanelLib key={s.id} id={s.id}>…</TabPanelLib>
    ))}
</TabSectionProvider>`;

export const getTabSectionLibSections = () => [
    {
        title: "TabLayout — Overall structure",
        description:
            "Full-width header always visible, tab bar, then one section at a time across the full width. " +
            "For a page too long to scroll through (compare with AnchorLayout). Same sections as the " +
            "other templates. Useful for a detail page.",
        code: CODE_TAB_LAYOUT,
        component: <WireframeTabLayout />,
    },
    {
        title: "TabBarLib + TabPanelLib — Tabs",
        description:
            "Real render. ARIA \"tabs\" pattern: arrows (looping), Home, End. Sections stay mounted, hidden: " +
            "a lazy section loads the first time its tab opens, then is not reloaded. The open tab is kept in the URL (#section) and a " +
            "direct link opens it. Must be inside a TabSectionProvider (provided by TabLayout).",
        code: CODE_TAB_BAR,
        component: <TabsDemo />,
    },
];
