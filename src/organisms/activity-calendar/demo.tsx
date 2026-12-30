"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getActivityCalendarSections } from "@/organisms/activity-calendar/activity-calendar-lib.constants";

export default function ActivityCalendarDemo() {
    return <DemoPage sections={getActivityCalendarSections()} />;
}
