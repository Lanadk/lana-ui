"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getErrorStateSections } from "@/molecules/error-state/error-state-lib.constants";

export default function ErrorStateDemo() {
    return <DemoPage sections={getErrorStateSections()} />;
}
