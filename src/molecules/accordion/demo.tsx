"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getAccordionSections } from "@/molecules/accordion/accordion-lib.constants";

export default function AccordionDemo() {
    return <DemoPage sections={getAccordionSections()} />;
}
