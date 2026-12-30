"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getAnchorLayoutSections } from "@/template/anchor-layout/anchor-layout-lib.constants";

export default function AnchorSectionLibDemo() {
    return <DemoPage sections={getAnchorLayoutSections()} />;
}
