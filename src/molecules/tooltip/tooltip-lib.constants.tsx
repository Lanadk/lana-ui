"use client"

import React from "react";
import { Home, Mail, Settings } from "lucide-react";
import { TooltipLib } from "@/molecules/tooltip/tooltip-lib";

export const TOOLTIP_CODE = `<TooltipLib content="Home" placement="right">
    <a href="/" aria-label="Home"><Home /></a>
</TooltipLib>
`;

export const TOOLTIP_PLACEMENT_CODE = `<TooltipLib content="Above">…</TooltipLib>          // placement="top" by default
<TooltipLib content="Right" placement="right">…</TooltipLib>
<TooltipLib content="Below" placement="bottom">…</TooltipLib>
<TooltipLib content="Left" placement="left">…</TooltipLib>
`;

export const TOOLTIP_DISABLED_CODE = `// Expanded menu: the label is visible, no bubble needed.
<TooltipLib content="Messages" disabled={isOpen} placement="right">…</TooltipLib>
`;

const buttonClass= "inline-flex items-center justify-center rounded-lg border border-main bg-surface-2 px-3 py-2 text-sm";

export const getTooltipSections = () => [
    {
        title: "Name an icon",
        description: "Hover the button or reach it with Tab. Escape closes the bubble.",
        code: TOOLTIP_CODE,
        component: (
            <div className="flex gap-3">
                <TooltipLib content="Home" placement="right">
                    <a href="#" aria-label="Home" className={buttonClass}><Home size={18} aria-hidden="true" /></a>
                </TooltipLib>
                <TooltipLib content="Messages" placement="right">
                    <a href="#" aria-label="Messages" className={buttonClass}><Mail size={18} aria-hidden="true" /></a>
                </TooltipLib>
                <TooltipLib content="Settings" placement="right">
                    <button type="button" aria-label="Settings" className={buttonClass}><Settings size={18} aria-hidden="true" /></button>
                </TooltipLib>
            </div>
        ),
    },
    {
        title: "The four sides",
        description: "`placement` chooses the side; `top` is the default.",
        code: TOOLTIP_PLACEMENT_CODE,
        component: (
            <div className="flex flex-wrap gap-3 py-8">
                <TooltipLib content="Above"><button type="button" className={buttonClass}>top</button></TooltipLib>
                <TooltipLib content="Right" placement="right"><button type="button" className={buttonClass}>right</button></TooltipLib>
                <TooltipLib content="Below" placement="bottom"><button type="button" className={buttonClass}>bottom</button></TooltipLib>
                <TooltipLib content="Left" placement="left"><button type="button" className={buttonClass}>left</button></TooltipLib>
            </div>
        ),
    },
    {
        title: "Without a bubble",
        description: "`disabled` turns the tooltip off without changing the markup: useful in a menu whose labels are visible once it is expanded.",
        code: TOOLTIP_DISABLED_CODE,
        component: (
            <TooltipLib content="Messages" disabled placement="right">
                <a href="#" className={buttonClass}><Mail size={18} aria-hidden="true" /> <span className="ml-2">Messages</span></a>
            </TooltipLib>
        ),
    },
];
