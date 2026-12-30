"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTabsSections } from "@/molecules/tabs/tabs-lib.constants";

export default function TabsDemo() {
    return <DemoPage sections={getTabsSections()} />;
}
