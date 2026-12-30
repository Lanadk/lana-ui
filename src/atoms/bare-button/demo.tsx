"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getBareButtonSections } from "@/atoms/bare-button/bare-button-lib.constants";

export default function BareButtonDemo() {
    return <DemoPage sections={getBareButtonSections()} />;
}
