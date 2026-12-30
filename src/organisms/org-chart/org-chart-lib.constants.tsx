"use client";

import React, { useState } from "react";
import { OrgChartLib, OrgChartNode } from "@/organisms/org-chart/org-chart-lib";
import { tabPanelProps } from "@/molecules/tabs/tab-panel-props";
import { TabsLib } from "@/molecules/tabs/tabs-lib";

const ROOT: OrgChartNode = {
    id: "direction",
    title: "Management",
    subtitle: "Board",
    children: [
        {
            id: "team-a",
            title: "Team A",
            subtitle: "Lead: Alice Martin",
            href: "#",
            info: { subject: "Team lead", content: "Leads the team and reports to management." },
            children: [
                { id: "a1", title: "Bruno Petit", subtitle: "Assistant" },
                { id: "a2", title: "Chloé Roux", subtitle: "Assistant", note: "until 03/01/2026" },
            ],
        },
        {
            id: "team-b",
            variant: "group",
            title: "Team B (group label)",
            subtitle: "6",
            info: { subject: "Team B", content: "Info bubble (info field): here, the definition of the group." },
            children: ["David", "Emma Lefebvre-Desmarais", "Farid", "Gaëlle", "Hugo", "Inès"].map((p, i) => ({
                id: `b${i}`,
                title: p,
                subtitle: i === 1 ? "Member holding a role with a particularly long title" : "Member",
                avatar: { src: null },
                badge: { label: i % 2 ? "ABC" : "DE", background: "var(--lana-surface-3)", color: "var(--lana-foreground)", title: "Team" },
            })),
        },
    ],
};

const CODE = `<OrgChartLib root={{
  id: "direction", title: "Management", subtitle: "Board",
  children: [
    { id: "team-a", title: "Team A", href: "/…", children: [{ id: "a1", title: "Bruno Petit", subtitle: "Assistant" }] },
    { id: "team-b", variant: "group", title: "Team B", info: { subject: "Team B", content: "Definition…" }, children: […] },
    …
  ],
}} />
`;

const CODE_TOOLBAR = `<OrgChartLib
  root={root}
  showExpandControls
  toolbar={<TabsLib tabs={…} activeId={…} onChange={…} ariaLabel="Periods" idPrefix="periods" />}
  treeProps={tabPanelProps("periods", active)}
/>`;

const PERIODS = [
    { id: "p1", label: "Period 1" },
    { id: "p2", label: "Period 2" },
];

/** Tabs in the toolbar, above the "Expand / Collapse all" buttons. */
function OrgChartToolbarDemo() {
    const [active, setActive] = useState("p1");
    return (
        <OrgChartLib
            root={{ ...ROOT, subtitle: PERIODS.find((p) => p.id === active)?.label }}
            showExpandControls
            toolbar={<TabsLib tabs={PERIODS} activeId={active} onChange={setActive} ariaLabel="Periods" idPrefix="demo-org-periods" />}
            treeProps={tabPanelProps("demo-org-periods", active)}
        />
    );
}

const CODE_PYRAMID = `<OrgChartLib root={root} layout="pyramid" />

// "Tree / Pyramid" selector; controlled to keep the choice from one tab to another:
const [layout, setLayout] = useState<OrgChartLayout>("tree");
<OrgChartLib root={root} showExpandControls showLayoutToggle layout={layout} onLayoutChange={setLayout} />`;

export const getOrgChartSections = () => [
    {
        title: "Tree",
        description: "The default layout. Beyond three people without a team, they are shown in a compact grid. The `group` variant shows a label without a card.",
        code: CODE,
        component: <OrgChartLib root={ROOT} />,
    },
    {
        title: "With controls",
        description: "`showExpandControls` adds “Expand all” and “Collapse all”. `toolbar` puts your own controls above, tabs for instance.",
        code: CODE_TOOLBAR,
        component: <OrgChartToolbarDemo />,
    },
    {
        title: "Pyramid",
        description: "`layout=\"pyramid\"` centers each level under the previous one. `showLayoutToggle` lets the reader choose.",
        code: CODE_PYRAMID,
        component: <OrgChartLib root={ROOT} layout="pyramid" showExpandControls showLayoutToggle />,
    },
];
