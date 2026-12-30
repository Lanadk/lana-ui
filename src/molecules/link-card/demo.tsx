"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getLinkCardSections } from "@/molecules/link-card/link-card-lib.constants";

export default function LinkCardDemo() {
    return <DemoPage sections={getLinkCardSections()} />;
}
