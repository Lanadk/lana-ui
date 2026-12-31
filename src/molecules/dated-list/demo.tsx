"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getDatedListSections } from "@/molecules/dated-list/dated-list-lib.constants";

export default function DatedListDemo() {
    return <DemoPage sections={getDatedListSections()} />;
}
