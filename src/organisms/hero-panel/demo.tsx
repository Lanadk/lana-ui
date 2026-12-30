"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getHeroPanelSections } from "@/organisms/hero-panel/hero-panel-lib.constants";

export default function HeroPanelDemo() {
    return <DemoPage sections={getHeroPanelSections()} />;
}
