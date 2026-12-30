"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTooltipSections } from "@/molecules/tooltip/tooltip-lib.constants";

export default function TooltipDemo() {
    return <DemoPage sections={getTooltipSections()} />;
}
