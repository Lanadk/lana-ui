"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getJourneySections } from "@/molecules/journey/journey-lib.constants";

export default function JourneyDemo() {
    return <DemoPage sections={getJourneySections()} />;
}
