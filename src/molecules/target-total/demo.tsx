"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTargetTotalSections } from "@/molecules/target-total/target-total-lib.constants";

export default function TargetTotalDemo() {
    return <DemoPage sections={getTargetTotalSections()} />;
}
