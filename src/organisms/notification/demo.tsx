"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getNotificationSections } from "@/organisms/notification/notification-lib.constants";

export default function NotificationDemo() {
    return <DemoPage sections={getNotificationSections()} />;
}
