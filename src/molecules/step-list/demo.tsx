"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getStepListSections } from "@/molecules/step-list/step-list-lib.constants";

export default function StepListDemo() {
    return <DemoPage sections={getStepListSections()} />;
}
