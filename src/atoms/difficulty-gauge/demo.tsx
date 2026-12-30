"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getDifficultyGaugeSections } from "@/atoms/difficulty-gauge/difficulty-gauge-lib.constants";

export default function DifficultyGaugeDemo() {
    return <DemoPage sections={getDifficultyGaugeSections()} />;
}
