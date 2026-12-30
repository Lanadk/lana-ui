"use client";

import React from "react";
import { InfoTipLib } from "@/molecules/info-tip/info-tip-lib";

const CODE_ICON = `<p>
  Treasury <InfoTipLib subject="Treasury">The treasury manages the association's budget.</InfoTipLib>
</p>`;

const CODE_LABEL = `<InfoTipLib label="Definition: assistant treasurer" subject="Assistant treasurer">
  Board member in charge of part of the treasurer's duties.
</InfoTipLib>`;

const CODE_RICH = `<InfoTipLib subject="Treasury" align="end">
  <span className="block">The treasury manages the association's budget.</span>
  <span className="mt-1 block text-xs text-subtitle-accent">Source: Bylaws, art. 15</span>
</InfoTipLib>`;

export const getInfoTipSections = () => [
    {
        title: "Next to a label",
        description: "A click or Enter opens the bubble; Escape or a click elsewhere closes it. `subject` names what is defined, for screen readers.",
        code: CODE_ICON,
        component: (
            <p className="text-sm">
                Treasury <InfoTipLib subject="Treasury">The treasury manages the association&apos;s budget and administrative services.</InfoTipLib>
            </p>
        ),
    },
    {
        title: "With its own text",
        description: "With `label`, the text and the icon make a single button.",
        code: CODE_LABEL,
        component: (
            <InfoTipLib label="Definition: assistant treasurer" subject="Assistant treasurer">
                Board member in charge of part of the treasurer&apos;s duties.
            </InfoTipLib>
        ),
    },
    {
        title: "Rich content, aligned to the right",
        description: "The bubble accepts links and lists. Near the right edge of the page, `align=\"end\"` makes it open towards the left.",
        code: CODE_RICH,
        component: (
            <div className="flex justify-end">
                <InfoTipLib subject="Treasury" align="end">
                    <span className="block">The treasury manages the association&apos;s budget and administrative services.</span>
                    <span className="mt-1 block text-xs text-subtitle-accent">Source: association bylaws, art. 15</span>
                </InfoTipLib>
            </div>
        ),
    },
];
