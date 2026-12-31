"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getActivityTracksSections } from "@/organisms/activity-tracks/activity-tracks-lib.constants";

export default function ActivityTracksDemo() {
    return <DemoPage sections={getActivityTracksSections()} />;
}
