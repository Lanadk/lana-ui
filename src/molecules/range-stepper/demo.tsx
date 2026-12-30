"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getRangeStepperSections } from "@/molecules/range-stepper/range-stepper-lib.constants";

export default function RangeStepperDemo() {
    return <DemoPage sections={getRangeStepperSections()} />;
}
