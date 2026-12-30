"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getScrollHintSections } from "@/atoms/scroll-hint/scroll-hint-lib.constants";

export default function ScrollHintDemo() {
    return <DemoPage sections={getScrollHintSections()} />;
}
