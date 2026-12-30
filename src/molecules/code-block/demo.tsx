"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getCodeBlockSections } from "@/molecules/code-block/code-block-lib.constants";

export default function CodeBlockDemo() {
    return <DemoPage sections={getCodeBlockSections()} />;
}
