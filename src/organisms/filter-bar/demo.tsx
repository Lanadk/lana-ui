"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getFilterBarSections } from "@/organisms/filter-bar/filter-bar-lib.constants";

export default function FilterBarDemo() {
    return <DemoPage sections={getFilterBarSections()} />;
}
