"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getSkeletonCardsSections } from "@/molecules/skeleton-cards/skeleton-cards-lib.constants";

export default function SkeletonCardsDemo() {
    return <DemoPage sections={getSkeletonCardsSections()} />;
}
