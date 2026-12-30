"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getThresholdBarsSections } from "@/molecules/threshold-bars/threshold-bars-lib.constants";

export default function ThresholdBarsDemo() {
    return <DemoPage sections={getThresholdBarsSections()} />;
}
