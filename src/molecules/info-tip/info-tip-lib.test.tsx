import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { InfoTipLib } from "./info-tip-lib";

function renderTip() {
    render(
        <div>
            <InfoTipLib subject="Treasury">The treasury manages the budget.</InfoTipLib>
            <button type="button">Elsewhere</button>
        </div>
    );
    return screen.getByRole("button", { name: "Definition: Treasury" });
}

describe("InfoTipLib", () => {
    it("keeps the bubble closed until the button is pressed", () => {
        const button = renderTip();

        expect(button).toHaveAttribute("aria-expanded", "false");
        expect(screen.queryByText("The treasury manages the budget.")).not.toBeInTheDocument();
    });

    it("opens the bubble on click and closes it on a second click", () => {
        const button = renderTip();

        fireEvent.click(button);
        const bubble = screen.getByRole("note");
        expect(bubble).toHaveTextContent("The treasury manages the budget.");
        expect(button).toHaveAttribute("aria-expanded", "true");
        expect(button).toHaveAttribute("aria-controls", bubble.id);

        fireEvent.click(button);
        expect(screen.queryByRole("note")).not.toBeInTheDocument();
    });

    it("closes with Escape and gives focus back to the button", () => {
        const button = renderTip();

        fireEvent.click(button);
        fireEvent.keyDown(document, { key: "Escape" });

        expect(screen.queryByRole("note")).not.toBeInTheDocument();
        expect(button).toHaveFocus();
    });

    it("closes when clicking elsewhere, not when clicking inside the bubble", () => {
        const button = renderTip();

        fireEvent.click(button);
        fireEvent.pointerDown(screen.getByRole("note"));
        expect(screen.getByRole("note")).toBeInTheDocument();

        fireEvent.pointerDown(screen.getByRole("button", { name: "Elsewhere" }));
        expect(screen.queryByRole("note")).not.toBeInTheDocument();
    });

    it("shows an optional label and a generic name without subject", () => {
        render(<InfoTipLib label="What is this?">Text</InfoTipLib>);

        expect(screen.getByText("What is this?")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "More information" })).toBeInTheDocument();
    });
});
