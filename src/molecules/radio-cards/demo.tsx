"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getRadioCardsSections } from "@/molecules/radio-cards/radio-cards-lib.constants";

export default function RadioCardsDemo() {
    return <DemoPage sections={getRadioCardsSections()} />;
}
