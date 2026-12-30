"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getComingSoonSections } from "@/molecules/coming-soon/coming-soon-lib.constants";

export default function ComingSoonDemo() {
    return <DemoPage sections={getComingSoonSections()} />;
}
