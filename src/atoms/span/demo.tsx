"use client";

import { useState } from "react";
import { DemoPage } from "@/_demo/demo-page";
import { getSpanSections } from "@/atoms/span/span-lib.constants";

export default function SpanDemo() {
    const [clickCount, setClickCount] = useState(0);

    return <DemoPage sections={getSpanSections(clickCount, setClickCount)} />;
}
