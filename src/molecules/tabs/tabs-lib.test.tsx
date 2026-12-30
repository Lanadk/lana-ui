import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { tabPanelProps } from "@/molecules/tabs/tab-panel-props";
import { TabsLib } from "@/molecules/tabs/tabs-lib";

const TABS = [
    { id: "a", label: "Alpha" },
    { id: "b", label: "Beta", badge: 3 },
    { id: "c", label: "Gamma" },
];

function Harness() {
    const [active, setActive] = useState("a");
    return (
        <>
            <TabsLib tabs={TABS} activeId={active} onChange={setActive} ariaLabel="Vues" idPrefix="t" />
            <div {...tabPanelProps("t", active)}>Content {active}</div>
        </>
    );
}

describe("TabsLib", () => {
    it("exposes an accessible tab list, a single tab in the tab order", () => {
        render(<Harness />);

        expect(screen.getByRole("tablist", { name: "Vues" })).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: "Alpha" })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("tab", { name: "Alpha" })).toHaveAttribute("tabindex", "0");
        expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("tabindex", "-1");
        expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "t-tab-a");
    });

    it("switches tab on click", () => {
        render(<Harness />);

        fireEvent.click(screen.getByRole("tab", { name: /Beta/ }));

        expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("tabpanel")).toHaveTextContent("Content b");
    });

    it("bold copy of the label reserving the width: invisible to screen readers", () => {
        render(<Harness />);

        const alpha = screen.getByRole("tab", { name: "Alpha" });
        expect(alpha).toHaveAccessibleName("Alpha");
        expect(alpha.querySelector(".tabs-lib__label-bold")).toHaveAttribute("aria-hidden", "true");
    });

    it("variant: underlined by default, “segmented” on request", () => {
        const { rerender } = render(<TabsLib tabs={TABS} activeId="a" onChange={() => {}} ariaLabel="Vues" idPrefix="v" />);
        expect(screen.getByRole("tablist")).toHaveClass("tabs-lib--underline");

        rerender(<TabsLib tabs={TABS} activeId="a" onChange={() => {}} ariaLabel="Vues" idPrefix="v" variant="segmented" />);
        expect(screen.getByRole("tablist")).toHaveClass("tabs-lib--segmented");
        expect(screen.getByRole("tablist")).not.toHaveClass("tabs-lib--full");

        rerender(<TabsLib tabs={TABS} activeId="a" onChange={() => {}} ariaLabel="Vues" idPrefix="v" variant="segmented" fullWidth />);
        expect(screen.getByRole("tablist")).toHaveClass("tabs-lib--full");
    });

    it("is keyboard-operable: arrows (looping), Home and End", () => {
        render(<Harness />);
        const alpha = screen.getByRole("tab", { name: "Alpha" });

        fireEvent.keyDown(alpha, { key: "ArrowLeft" });
        expect(screen.getByRole("tab", { name: "Gamma" })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("tab", { name: "Gamma" })).toHaveFocus();

        fireEvent.keyDown(screen.getByRole("tab", { name: "Gamma" }), { key: "Home" });
        expect(screen.getByRole("tab", { name: "Alpha" })).toHaveAttribute("aria-selected", "true");

        fireEvent.keyDown(screen.getByRole("tab", { name: "Alpha" }), { key: "End" });
        expect(screen.getByRole("tab", { name: "Gamma" })).toHaveAttribute("aria-selected", "true");
    });
});
