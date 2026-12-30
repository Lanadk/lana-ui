"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getCardsSections } from "@/molecules/cards/cards-lib.constants";

export default function KpiCardDemo() {
    return <DemoPage sections={getCardsSections()} />;
}
