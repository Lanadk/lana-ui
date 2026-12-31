"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getBarTableSections } from "@/molecules/bar-table/bar-table-lib.constants";

export default function BarTableDemo() {
    return <DemoPage sections={getBarTableSections()} />;
}
