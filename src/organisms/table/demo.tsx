"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTableSections } from "@/organisms/table/table-lib.constants";

export default function BadgeDemo() {
    return <DemoPage sections={getTableSections()} />;
}
