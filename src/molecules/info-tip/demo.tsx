"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getInfoTipSections } from "@/molecules/info-tip/info-tip-lib.constants";

export default function InfoTipDemo() {
    return <DemoPage sections={getInfoTipSections()} />;
}
