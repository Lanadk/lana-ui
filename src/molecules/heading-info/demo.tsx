"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getHeadingInfoSections } from "@/molecules/heading-info/heading-info-lib.constants";

export default function HeadingInfoDemo() {
    return <DemoPage sections={getHeadingInfoSections()} />;
}
