"use client";

import { useState } from "react";
import { DemoPage } from "@/_demo/demo-page";
import { getToggleSwitchSections } from "@/atoms/toggle-switch/toggle-switch-lib.constants";

export default function ToggleSwitchDemo() {
    const [isWifiOn, setIsWifiOn] = useState(false);
    const [isBluetoothOn, setIsBluetoothOn] = useState(true);
    const [isNotificationsOn, setIsNotificationsOn] = useState(false);
    const [isSmall, setIsSmall] = useState(false);
    const [isMedium, setIsMedium] = useState(false);

    return <DemoPage sections={getToggleSwitchSections(
        isSmall,
        setIsSmall,
        isMedium,
        setIsMedium,
        isWifiOn,
        setIsWifiOn,
        isBluetoothOn,
        setIsBluetoothOn,
        isNotificationsOn,
        setIsNotificationsOn
    )} />;
}
