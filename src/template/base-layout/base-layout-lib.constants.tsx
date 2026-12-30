import React from "react";
import { WireBox, WireLabel } from "@/template/debug/wireframe/wire-frame.utils";

/*
 * Wireframe rather than a real render: BaseLayoutLib takes the full screen
 * height (`min-h-screen`), it would overflow the demo frame.
 */
const WireframeBaseLayout = () => (
    <div className="w-full border border-main rounded-lg p-2" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
        <div className="mb-2"><WireLabel>BaseLayoutLib · min-h-screen, fond de page</WireLabel></div>
        <div className="mx-auto max-w-2xl border border-main rounded p-4 flex flex-col gap-3" style={{ borderStyle: "dashed" }}>
            <WireLabel>max-w-screen-2xl · marges responsives (px-4 → px-8)</WireLabel>
            <WireBox label="PageHeaderLib" height="h-10" />
            <WireBox label="children" height="h-24" />
        </div>
    </div>
);

const CODE_BASE_LAYOUT = `<BaseLayoutLib>
    <PageHeaderLib title="Teams" subtitle="The teams" />
    {/* page content */}
</BaseLayoutLib>`;

const WireframeBleedOnMobile = () => (
    <div className="grid w-full grid-cols-[1fr_2fr] gap-4">
        <div className="flex flex-col gap-2">
            <WireLabel>Mobile · edge to edge</WireLabel>
            <div className="border border-main rounded flex flex-col" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
                <WireBox label="Card, full width" height="h-28" />
            </div>
        </div>
        <div className="flex flex-col gap-2">
            <WireLabel>Desktop · marges habituelles</WireLabel>
            <div className="border border-main rounded p-4" style={{ borderStyle: "dashed", backgroundColor: "var(--lana-surface-2)" }}>
                <WireBox label="Card" height="h-20" />
            </div>
        </div>
    </div>
);

const CODE_BLEED_ON_MOBILE = `<BaseLayoutLib bleedOnMobile>
    <CardLib … />
</BaseLayoutLib>`;

export const getBaseLayoutSections = () => [
    {
        title: "Structure",
        description: "Page container: background, centered max width and responsive margins. Used by view pages (lists, details, statistics…) and by AnchorLayoutLib.",
        code: CODE_BASE_LAYOUT,
        component: <WireframeBaseLayout />,
    },
    {
        title: "Edge to edge on mobile (bleedOnMobile)",
        description: "No margins below `sm`, for content that must take the whole phone screen (e.g. a full-page card); usual margins above.",
        code: CODE_BLEED_ON_MOBILE,
        component: <WireframeBleedOnMobile />,
    },
];
