"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getSpinnerSections } from "@/atoms/spinner/spinner-lib.constants";

export default function SpinnerDemo() {
    return <DemoPage sections={getSpinnerSections()} />;
}
