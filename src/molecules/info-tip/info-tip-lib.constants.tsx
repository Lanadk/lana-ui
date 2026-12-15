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
        title: "Icon alone, next to a label (click or Enter: opens; Escape or click elsewhere: closes)",
        code: CODE_ICON,
        component: (
            <p className="text-sm">
                Treasury <InfoTipLib subject="Treasury">The treasury manages the association&apos;s budget and administrative services.</InfoTipLib>
            </p>
        ),
    },
    {
        title: "With a text before the icon (label)",
        code: CODE_LABEL,
        component: (
            <InfoTipLib label="Definition: assistant treasurer" subject="Assistant treasurer">
                Board member in charge of part of the treasurer&apos;s duties.
            </InfoTipLib>
        ),
    },
    {
        title: "Free content (definition + source) and bubble anchored to the right (align=\"end\")",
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
