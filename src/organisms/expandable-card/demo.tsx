"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getExpandableCardSections } from "@/organisms/expandable-card/expandable-card-lib.constants";

export default function ExpandableCardDemo() {
    return <DemoPage sections={getExpandableCardSections()} />;
}
