"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getCalloutSections } from "@/molecules/callout/callout-lib.constants";

export default function CalloutDemo() {
    return <DemoPage sections={getCalloutSections()} />;
}
