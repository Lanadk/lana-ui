"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getBentoSections } from "@/molecules/bento/bento-lib.constants";

export default function BentoDemo() {
    return <DemoPage sections={getBentoSections()} />;
}
