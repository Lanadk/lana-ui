import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { DeviceFrameLib } from "@/molecules/device-frame/device-frame-lib";

describe("DeviceFrameLib", () => {
    it("shows the content in the screen; the frame and status bar are hidden from screen readers", () => {
        const { container } = render(<DeviceFrameLib time="18:30"><p>Content</p></DeviceFrameLib>);

        expect(screen.getByText("Content").closest(".device-frame__content")).toBeInTheDocument();
        expect(container.querySelector(".device-frame__status")).toHaveAttribute("aria-hidden", "true");
        expect(container.querySelector(".device-frame__time")).toHaveTextContent("18:30");
    });

    it("phone by default (Dynamic Island); tablet: front camera, no Dynamic Island", () => {
        const { container: phone } = render(<DeviceFrameLib><p>A</p></DeviceFrameLib>);
        expect(phone.firstChild).toHaveClass("device-frame--phone");
        expect(phone.querySelector(".device-frame__island")).toBeInTheDocument();

        const { container: tablet } = render(<DeviceFrameLib device="tablet"><p>B</p></DeviceFrameLib>);
        expect(tablet.firstChild).toHaveClass("device-frame--tablet");
        expect(tablet.querySelector(".device-frame__island")).not.toBeInTheDocument();
        expect(tablet.querySelector(".device-frame__camera")).toBeInTheDocument();
    });
});
