"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getMobileDisclosureSections } from "@/molecules/mobile-disclosure/mobile-disclosure-lib.constants";

export default function MobileDisclosureDemo() {
    return <DemoPage sections={getMobileDisclosureSections()} />;
}
