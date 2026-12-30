"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getChartSection } from "@/organisms/chart/chart.constants";

export default function FilterBarDemo() {
    return <DemoPage sections={getChartSection()} />;
}
