"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getDeviceFrameSections } from "@/molecules/device-frame/device-frame-lib.constants";

export default function DeviceFrameDemo() {
    return <DemoPage sections={getDeviceFrameSections()} />;
}
