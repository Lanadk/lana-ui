"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getStepperSections } from "@/molecules/stepper/stepper-lib.constants";

export default function StepperDemo() {
    return <DemoPage sections={getStepperSections()} />;
}
