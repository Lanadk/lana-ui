"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getScrollProgressSections } from "@/organisms/scroll-progress/scroll-progress-lib.constants";

export default function ScrollProgressDemo() {
    return <DemoPage sections={getScrollProgressSections()} />;
}
