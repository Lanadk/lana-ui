"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getPageHeaderSections } from "@/organisms/page-header/page-header-lib.constants";

export default function PageHeaderDemo() {
    return <DemoPage sections={getPageHeaderSections()} />;
}
