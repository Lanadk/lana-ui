"use client";

import React, { useState } from "react";
import { tabPanelProps } from "@/molecules/tabs/tab-panel-props";
import { TabsLib, TabsLibVariant } from "@/molecules/tabs/tabs-lib";
import { SpanLib } from "@/atoms/span/span-lib";

const DEMO_TABS = [
    { id: "direct", label: "Live" },
    { id: "requests", label: "Requests", badge: 24 },
    { id: "pages", label: "Pages", badge: 5 },
];

function TabsDemo({ withBadges, variant = "underline", fullWidth = false }: { withBadges: boolean; variant?: TabsLibVariant; fullWidth?: boolean }) {
    const [active, setActive] = useState("direct");
    const tabs = withBadges ? DEMO_TABS : DEMO_TABS.map(({ id, label }) => ({ id, label }));
    const prefix = `demo-${variant}-${withBadges ? "badges" : "simple"}${fullWidth ? "-full" : ""}`;
    return (
        <div className="flex flex-col gap-3">
            <TabsLib tabs={tabs} activeId={active} onChange={setActive} ariaLabel="Tabs demo" idPrefix={prefix} variant={variant} fullWidth={fullWidth} />
            <div {...tabPanelProps(prefix, active)} className="rounded border border-main p-4">
                <SpanLib>Content of the “{tabs.find((t) => t.id === active)?.label}” tab</SpanLib>
            </div>
        </div>
    );
}

const CODE_SIMPLE = `const [active, setActive] = useState("direct");

<TabsLib
  tabs={[{ id: "direct", label: "Live" }, { id: "requests", label: "Requests" }]}
  activeId={active}
  onChange={setActive}
  ariaLabel="Page views"
  idPrefix="perf"
/>
<div {...tabPanelProps("perf", active)}>…</div>`;

const CODE_BADGES = `<TabsLib
  tabs={[{ id: "requests", label: "Requests", badge: 24 }, { id: "pages", label: "Pages", badge: 5 }]}
  …
/>`;

const CODE_SEGMENTED = `<TabsLib
  tabs={[{ id: "team", label: "Team" }, { id: "management", label: "Management" }]}
  activeId={active}
  onChange={setActive}
  ariaLabel="Shown organization"
  idPrefix="organization"
  variant="segmented"
/>`;

const CODE_FULL_WIDTH = `<TabsLib
  tabs={[{ id: "team", label: "Team" }, { id: "management", label: "Management" }]}
  …
  variant="segmented"
  fullWidth
/>`;

export const getTabsSections = () => [
    {
        title: "Underlined tabs",
        description: "Click or keyboard: left / right arrows, Home / End. A single tab in the tab order (ARIA “tabs” pattern).",
        code: CODE_SIMPLE,
        component: <TabsDemo withBadges={false} />,
    },
    {
        title: "With counters",
        description: "A badge after the label, for instance a number of items.",
        code: CODE_BADGES,
        component: <TabsDemo withBadges />,
    },
    {
        title: "Segmented tabs",
        description: "Pill selector, active tab filled. To tell one level of tabs from another, underlined level on the same page (e.g. team / management on one page). Same keyboard behavior.",
        code: CODE_SEGMENTED,
        component: <TabsDemo withBadges={false} variant="segmented" />,
    },
    {
        title: "Full width",
        description: "`fullWidth`: the list takes the full width, each tab an equal share (two tabs = two halves). Works with both variants.",
        code: CODE_FULL_WIDTH,
        component: <TabsDemo withBadges={false} variant="segmented" fullWidth />,
    },
];
