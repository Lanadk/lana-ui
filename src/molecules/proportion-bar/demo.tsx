"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getProportionBarSections } from "@/molecules/proportion-bar/proportion-bar-lib.constants";

export default function ProportionBarDemo() {
    return <DemoPage sections={getProportionBarSections()} />;
}
