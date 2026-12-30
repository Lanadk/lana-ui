"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getPageStateSections } from "@/organisms/page-state/page-state-lib.constants";

export default function PageStateDemo() {
    return <DemoPage sections={getPageStateSections()} />;
}
