"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getBackLinkSections } from "@/atoms/back-link/back-link-lib.constants";

export default function BackLinkDemo() {
    return <DemoPage sections={getBackLinkSections()} />;
}
