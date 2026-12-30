import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { ButtonLib } from "@/atoms/button/button-lib";
import { tooltipAnchor, tooltipShift, TooltipLib } from "@/molecules/tooltip/tooltip-lib";

const renderTip = (props: Partial<React.ComponentProps<typeof TooltipLib>> = {}) => {
    render(
        <div>
            <TooltipLib content="Messages" placement="right" delay={0} {...props}>
                <a href="#messages" aria-label="Messages">icon</a>
            </TooltipLib>
            <button type="button">Elsewhere</button>
        </div>
    );
    return screen.getByRole("link", { name: "Messages" });
};

describe("tooltipAnchor", () => {
    const rect = { top: 100, bottom: 140, left: 10, right: 60 };

    it("anchors the bubble at the trigger's edge, on the requested side, at 8px", () => {
        expect(tooltipAnchor(rect, "right")).toEqual({ left: 68, top: 120 });
        expect(tooltipAnchor(rect, "left")).toEqual({ left: 2, top: 120 });
        expect(tooltipAnchor(rect, "top")).toEqual({ left: 35, top: 92 });
        expect(tooltipAnchor(rect, "bottom")).toEqual({ left: 35, top: 148 });
    });
});

describe("tooltipShift", () => {
    const viewport = { width: 375, height: 700 };

    it("brings back on screen a bubble overflowing left or right (mobile)", () => {
        expect(tooltipShift({ left: -60, right: 160, top: 100, bottom: 150 }, "bottom", viewport)).toEqual({ x: 68, y: 0 });
        expect(tooltipShift({ left: 250, right: 420, top: 100, bottom: 150 }, "top", viewport)).toEqual({ x: -53, y: 0 });
    });

    it("does not move a bubble that fits on screen", () => {
        expect(tooltipShift({ left: 40, right: 260, top: 100, bottom: 150 }, "bottom", viewport)).toEqual({ x: 0, y: 0 });
    });

    it("re-aligns vertically a bubble placed left or right", () => {
        expect(tooltipShift({ left: 100, right: 200, top: -20, bottom: 40 }, "right", viewport)).toEqual({ x: 0, y: 28 });
    });
});

describe("TooltipLib", () => {
    it("closed at first", () => {
        renderTip();

        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("on hover: bubble shown, tied to the trigger (aria-describedby); closed when the mouse leaves", () => {
        const triggerEl = renderTip();

        fireEvent.mouseEnter(triggerEl);
        const bubbleEl = screen.getByRole("tooltip");
        expect(bubbleEl).toHaveTextContent("Messages");
        expect(bubbleEl).toHaveClass("tooltip-lib--right");
        expect(triggerEl).toHaveAttribute("aria-describedby", bubbleEl.id);

        fireEvent.mouseLeave(triggerEl);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        expect(triggerEl).not.toHaveAttribute("aria-describedby");
    });

    it("on hover, waits for the delay before opening", () => {
        jest.useFakeTimers();
        const triggerEl = renderTip({ delay: 200 });

        fireEvent.mouseEnter(triggerEl);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        act(() => { jest.advanceTimersByTime(200); });
        expect(screen.getByRole("tooltip")).toBeInTheDocument();

        jest.useRealTimers();
    });

    it("keyboard: opened on focus (Tab), closed when focus leaves", async () => {
        const user = userEvent.setup();
        renderTip();

        await user.tab();
        expect(screen.getByRole("tooltip")).toHaveTextContent("Messages");

        await user.tab();
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("Escape closes the bubble", () => {
        const triggerEl = renderTip();

        fireEvent.mouseEnter(triggerEl);
        fireEvent.keyDown(window, { key: "Escape" });

        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("closes on click on the trigger", () => {
        const triggerEl = renderTip();

        fireEvent.mouseEnter(triggerEl);
        fireEvent.pointerDown(triggerEl);

        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("keeps the child's listeners", () => {
        const onMouseEnter = jest.fn();
        render(
            <TooltipLib content="Help" delay={0}>
                <button type="button" onMouseEnter={onMouseEnter}>?</button>
            </TooltipLib>
        );

        fireEvent.mouseEnter(screen.getByRole("button"));

        expect(onMouseEnter).toHaveBeenCalledTimes(1);
        expect(screen.getByRole("tooltip")).toBeInTheDocument();
    });

    it("disabled or empty content: never a bubble", () => {
        const triggerEl = renderTip({ disabled: true });
        fireEvent.mouseEnter(triggerEl);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("disabled while open: does not reappear on its own when re-enabled", () => {
        const { rerender } = render(
            <TooltipLib content="Messages" delay={0}><a href="#">x</a></TooltipLib>
        );
        fireEvent.mouseEnter(screen.getByRole("link"));
        expect(screen.getByRole("tooltip")).toBeInTheDocument();

        rerender(<TooltipLib content="Messages" delay={0} disabled><a href="#">x</a></TooltipLib>);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

        rerender(<TooltipLib content="Messages" delay={0}><a href="#">x</a></TooltipLib>);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("works around a ButtonLib, on hover and on keyboard focus", async () => {
        const user = userEvent.setup();
        render(<TooltipLib content="Help" delay={0}><ButtonLib text="Save" /></TooltipLib>);
        const button = screen.getByRole("button", { name: "Save" });

        fireEvent.mouseEnter(button);
        expect(screen.getByRole("tooltip")).toHaveTextContent("Help");
        expect(button).toHaveAccessibleDescription("Help");
        fireEvent.mouseLeave(button);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

        await user.tab();
        expect(button).toHaveFocus();
        expect(screen.getByRole("tooltip")).toBeInTheDocument();
    });
});
