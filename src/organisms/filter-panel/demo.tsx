"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getFilterPanelSections } from "@/organisms/filter-panel/filter-panel-lib.constants";

export default function FilterPanelDemo() {
    return <DemoPage sections={getFilterPanelSections()} />;
}
