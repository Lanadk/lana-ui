"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getMatchNavigatorSections } from "@/molecules/match-navigator/match-navigator-lib.constants";

export default function MatchNavigatorDemo() {
    return <DemoPage sections={getMatchNavigatorSections()} />;
}
