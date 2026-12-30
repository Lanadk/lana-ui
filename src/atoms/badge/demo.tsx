"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getBadgeSections } from "@/atoms/badge/badge-lib.constants";

export default function BadgeDemo() {
    return <DemoPage sections={getBadgeSections()} />;
}
