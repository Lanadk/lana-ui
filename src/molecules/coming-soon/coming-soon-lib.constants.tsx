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
        title: "Default",
        description: "Wrap the preview: it is blurred, cannot be clicked, and only the label is read by a screen reader.",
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
        title: "Your own label",
        description: "`label` can give a date or a reason.",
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
        title: "Blur strength",
        description: "`blur` is in pixels: 2 lets the content be guessed, 6 is the default, 10 hides it.",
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
