"use client"

import React from "react";
import { DeviceFrameLib } from "@/molecules/device-frame/device-frame-lib";

export const DEVICE_FRAME_TABLET_CODE = `<DeviceFrameLib device="tablet" style={{ "--device-width": "min(560px, 76vw)" } as React.CSSProperties}>
    <div className="p-4">Screen content</div>
</DeviceFrameLib>
`;

export const DEVICE_FRAME_PHONE_CODE = `<DeviceFrameLib device="phone" time="18:30" style={{ "--device-width": "220px" } as React.CSSProperties}>
    ...
</DeviceFrameLib>
`;

const Screen = ({ heading, columns }: { heading: string; columns: number }) => (
    <div className="flex h-full flex-col gap-3 p-4">
        <p className="text-lg font-bold">{heading}</p>
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-lg border border-main bg-surface-2 p-3 text-sm">Item {i}</div>
            ))}
        </div>
    </div>
);

export const getDeviceFrameSections = () => [
    {
        title: "Tablet",
        description: "`device=\"tablet\"` gives a landscape frame. Your content fills the screen. The frame is 560 px wide by default: limit `--device-width` so that it fits on a phone.",
        code: DEVICE_FRAME_TABLET_CODE,
        component: (
            <DeviceFrameLib device="tablet" style={{ "--device-width": "min(560px, 76vw)" } as React.CSSProperties}>
                <Screen heading="My app" columns={2} />
            </DeviceFrameLib>
        ),
    },
    {
        title: "Phone",
        description: "The default frame. `--device-width` sets its width, `time` the clock of the status bar.",
        code: DEVICE_FRAME_PHONE_CODE,
        component: (
            <DeviceFrameLib device="phone" time="18:30" style={{ "--device-width": "220px" } as React.CSSProperties}>
                <Screen heading="My app" columns={1} />
            </DeviceFrameLib>
        ),
    },
];
