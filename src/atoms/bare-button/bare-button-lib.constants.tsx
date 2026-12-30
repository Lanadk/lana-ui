"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { BareButtonLib } from "@/atoms/bare-button/bare-button-lib";
import { TooltipLib } from "@/molecules/tooltip/tooltip-lib";

const CODE_TOOLTIP = `<TooltipLib content="Favorite: added to favorites">
  <BareButtonLib aria-label="Favorite">
    <Star aria-hidden className="size-6" />
  </BareButtonLib>
</TooltipLib>
`;

const CODE_CLICK = `<BareButtonLib aria-label="Favorite" onClick={() => setClicks((n) => n + 1)}>
  <Star aria-hidden className="size-6" />
</BareButtonLib>
`;

function DemoClick() {
    const [clicks, setClicks] = useState(0);
    return (
        <div className="flex items-center gap-3">
            <BareButtonLib aria-label="Favorite" onClick={() => setClicks((n) => n + 1)}>
                <Star aria-hidden className="size-6" />
            </BareButtonLib>
            <span className="text-sm">{clicks} click{clicks >= 2 ? "s" : ""}</span>
        </div>
    );
}

export const getBareButtonSections = () => [
    {
        title: "Trigger of a tooltip",
        description: "An icon alone cannot take focus. Inside a `BareButtonLib`, it can be reached with Tab and the tooltip opens for everyone.",
        code: CODE_TOOLTIP,
        component: (
            <TooltipLib content="Favorite: added to favorites">
                <BareButtonLib aria-label="Favorite">
                    <Star aria-hidden className="size-6" />
                </BareButtonLib>
            </TooltipLib>
        ),
    },
    { title: "Clickable content", description: "Any content becomes a real button. Without text inside, `aria-label` gives it a name.", code: CODE_CLICK, component: <DemoClick /> },
];
