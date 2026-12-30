"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getSelectControlSections } from "@/atoms/select-control/select-control-lib.constants";

export default function SelectControlDemo() {
    return <DemoPage sections={getSelectControlSections()} />;
}
