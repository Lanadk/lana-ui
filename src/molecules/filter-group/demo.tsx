"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getFilterGroupSections } from "@/molecules/filter-group/filter-group-lib.constants";

export default function FilterGroupDemo() {
    return <DemoPage sections={getFilterGroupSections()} />;
}
