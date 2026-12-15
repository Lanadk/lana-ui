import React from "react";
import { ComingSoonLib } from "@/molecules/coming-soon/coming-soon-lib";
import { KpiCardLib } from "@/molecules/cards/kpi-card/kpi-card-lib";

const CODE_DEFAULT = `<ComingSoonLib>
  <KpiCardLib kpiValue="60" kpiLabel="note" />
</ComingSoonLib>
`;

const CODE_LABEL = `<ComingSoonLib label="Arriving with version 2">
  …
</ComingSoonLib>
`;

const CODE_BLUR = `<ComingSoonLib blur={2}>   // light: the content can be guessed (default: 6)
  …
</ComingSoonLib>
`;

export const getComingSoonSections = () => [
    {
        title: "Default — “Coming soon” over a blurred preview",
        code: CODE_DEFAULT,
        component: (
            <div className="w-64">
                <ComingSoonLib>
                    <KpiCardLib kpiValue="60" kpiLabel="note" />
                </ComingSoonLib>
            </div>
        ),
    },
    {
        title: "Custom label",
        code: CODE_LABEL,
        component: (
            <div className="w-64">
                <ComingSoonLib label="Arriving with version 2">
                    <KpiCardLib kpiValue="42 %" kpiLabel="attendance rate" />
                </ComingSoonLib>
            </div>
        ),
    },
    {
        title: "Blur strength — `blur` in px (2 light, 6 default, 10 strong)",
        code: CODE_BLUR,
        component: (
            <div className="flex flex-wrap gap-4">
                {[2, 6, 10].map((blur) => (
                    <div key={blur} className="w-56">
                        <ComingSoonLib blur={blur} label={`blur={${blur}}`}>
                            <KpiCardLib kpiValue="60" kpiLabel="note" />
                        </ComingSoonLib>
                    </div>
                ))}
            </div>
        ),
    },
];
