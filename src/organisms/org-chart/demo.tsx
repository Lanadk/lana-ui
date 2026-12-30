"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getOrgChartSections } from "@/organisms/org-chart/org-chart-lib.constants";

export default function OrgChartDemo() {
    return <DemoPage sections={getOrgChartSections()} />;
}
