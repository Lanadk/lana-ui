"use client"

import {BadgeLib} from "@/atoms/badge/badge-lib";
import {SpanLib} from "@/atoms/span/span-lib";

export const BADGE_CODE_PRIMARY = `<BadgeLib text="Primary" variant="primary" />`;
export const BADGE_CODE_SECONDARY = `<BadgeLib text="Secondary" variant="secondary" />`;
export const BADGE_CODE_TERTIARY = `<BadgeLib text="Tertiary" variant="tertiary" />`;
export const BADGE_CODE_MULTIPLE = `<div className="flex gap-2">
  <BadgeLib text="New" variant="primary" />
  <BadgeLib text="Hot" variant="secondary" />
  <BadgeLib text="Sale" variant="tertiary" />
</div>`;
export const BADGE_CODE_USE_CASE = `<div className="flex items-center gap-2">
  <SpanLib>Status:</SpanLib>
  <BadgeLib text="Active" variant="primary" />
</div>

<div className="flex items-center gap-2">
  <SpanLib>Tags:</SpanLib>
  <BadgeLib text="React" variant="secondary" />
  <BadgeLib text="TypeScript" variant="secondary" />
  <BadgeLib text="Next.js" variant="secondary" />
</div>`;

export const getBadgeSections = () => [
    {
        title: "Primary",
        description: "The default variant, for the main status.",
        code: BADGE_CODE_PRIMARY,
        component: <BadgeLib text="Primary" variant="primary"/>
    },
    {
        title: "Secondary",
        description: "A second color, to tell another kind of label apart.",
        code: BADGE_CODE_SECONDARY,
        component: <BadgeLib text="Secondary" variant="secondary"/>
    },
    {
        title: "Tertiary",
        description: "The quietest one, for metadata.",
        code: BADGE_CODE_TERTIARY,
        component: <BadgeLib text="Tertiary" variant="tertiary"/>
    },
    {
        title: "Several badges",
        description: "Keep the same variant for the same meaning across the application.",
        code: BADGE_CODE_MULTIPLE,
        component: (
            <div className="flex gap-2">
                <BadgeLib text="New" variant="primary"/>
                <BadgeLib text="Hot" variant="secondary"/>
                <BadgeLib text="Sale" variant="tertiary"/>
            </div>
        )
    },
    {
        title: "Status and tags",
        description: "A word before the badges says what they describe: the color alone is not enough.",
        code: BADGE_CODE_USE_CASE,
        component: (
            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <SpanLib>Status:</SpanLib>
                    <BadgeLib text="Active" variant="primary"/>
                </div>
                <div className="flex items-center gap-2">
                    <SpanLib>Tags:</SpanLib>
                    <BadgeLib text="React" variant="secondary"/>
                    <BadgeLib text="TypeScript" variant="secondary"/>
                    <BadgeLib text="Next.js" variant="secondary"/>
                </div>
            </div>
        )
    }
];