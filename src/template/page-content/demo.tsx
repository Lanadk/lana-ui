"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getPageContentSections } from "@/template/page-content/page-content-lib.constants";

export default function PageContentDemo() {
    return <DemoPage sections={getPageContentSections()} />;
}
