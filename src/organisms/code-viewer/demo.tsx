"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getCodeViewerSections } from "@/organisms/code-viewer/code-viewer-lib.constants";

export default function CodeViewerDemo() {
    return <DemoPage sections={getCodeViewerSections()} />;
}
