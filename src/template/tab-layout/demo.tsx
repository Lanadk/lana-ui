"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTabLayoutSections } from "@/template/tab-layout/tab-layout-lib.constants";

export default function TabSectionLibDemo() {
    return <DemoPage sections={getTabLayoutSections()} />;
}
