"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTimelineSections } from "@/organisms/timeline/timeline-lib.constants";

export default function TimelineDemo() {
    return <DemoPage sections={getTimelineSections()} />;
}
