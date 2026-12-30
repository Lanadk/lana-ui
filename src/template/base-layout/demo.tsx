"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getBaseLayoutSections } from "@/template/base-layout/base-layout-lib.constants";

export default function BaseLayoutDemo() {
    return <DemoPage sections={getBaseLayoutSections()} />;
}
