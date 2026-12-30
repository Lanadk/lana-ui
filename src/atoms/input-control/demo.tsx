"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getInputControlSections } from "@/atoms/input-control/input-control-lib.constants";

export default function InputControlDemo() {
    return <DemoPage sections={getInputControlSections()} />;
}
