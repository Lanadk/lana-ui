"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getPersonSections } from "@/molecules/person/person-lib.constants";

export default function PersonDemo() {
    return <DemoPage sections={getPersonSections()} />;
}
