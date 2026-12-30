import React from "react";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { cn } from "@/_core/utils/cn";

export type DeviceFrameKind = "phone" | "tablet";

export type DeviceFrameLibProps = {
    children: React.ReactNode;
    /** `phone`: portrait smartphone (iPhone-like); `tablet`: landscape tablet (iPad-like). */
    device?: DeviceFrameKind;
    /** Time shown in the status bar. */
    time?: string;
    className?: string;
    style?: React.CSSProperties;
};

/**
 * Device frame around some content: smartphone (outline, side buttons,
 * Dynamic Island) or landscape tablet (thin bezel, front camera). Status bar
 * and home bar in both cases; `children` fills the screen.
 * Purely visual: the frame and status bar are hidden from screen
 * readers, the content keeps its own accessibility. Width adjustable with
 * `--device-width`.
 */
export function DeviceFrameLib({ children, device = "phone", time = "9:41", className, style }: DeviceFrameLibProps) {
    return (
        <div className={cn(`device-frame device-frame--${device}`, className)} style={style}>
            {device === "phone" ? (
                <>
                    <span className="device-frame__button device-frame__button--action" aria-hidden="true" />
                    <span className="device-frame__button device-frame__button--volume-up" aria-hidden="true" />
                    <span className="device-frame__button device-frame__button--volume-down" aria-hidden="true" />
                    <span className="device-frame__button device-frame__button--power" aria-hidden="true" />
                </>
            ) : (
                <>
                    <span className="device-frame__button device-frame__button--top" aria-hidden="true" />
                    <span className="device-frame__camera" aria-hidden="true" />
                </>
            )}

            <div className="device-frame__screen">
                <div className="device-frame__status" aria-hidden="true">
                    <span className="device-frame__time">{time}</span>
                    {device === "phone" && <span className="device-frame__island" />}
                    <span className="device-frame__icons">
                        <Signal size={12} strokeWidth={2.5} />
                        <Wifi size={12} strokeWidth={2.5} />
                        <BatteryFull size={15} strokeWidth={2} />
                    </span>
                </div>
                <div className="device-frame__content">{children}</div>
                <span className="device-frame__home-indicator" aria-hidden="true" />
            </div>
        </div>
    );
}
