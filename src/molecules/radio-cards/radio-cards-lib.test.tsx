import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { RadioCardsLib } from "./radio-cards-lib";

const OPTIONS = [
    { id: "a", label: "Option A", description: "Text A", badge: "default" },
    { id: "b", label: "Option B" },
];

describe("RadioCardsLib", () => {
    it("renders a labelled radio group, the chosen option checked", () => {
        render(<RadioCardsLib legend="Scenarios" options={OPTIONS} value="a" onSelect={jest.fn()} />);
        expect(screen.getByRole("group", { name: "Scenarios" })).toBeInTheDocument();
        expect(screen.getByRole("radio", { name: /Option A/ })).toBeChecked();
        expect(screen.getByRole("radio", { name: /Option B/ })).not.toBeChecked();
        expect(screen.getByText("default")).toBeInTheDocument();
    });

    it("reports choosing another option, and clicking the option already checked", () => {
        const onSelect = jest.fn();
        render(<RadioCardsLib legend="Scenarios" options={OPTIONS} value="a" onSelect={onSelect} />);
        fireEvent.click(screen.getByRole("radio", { name: /Option B/ }));
        expect(onSelect).toHaveBeenLastCalledWith("b");
        fireEvent.click(screen.getByRole("radio", { name: /Option A/ }));
        expect(onSelect).toHaveBeenLastCalledWith("a");
    });

    it("no option checked when the value is null", () => {
        render(<RadioCardsLib legend="Scenarios" options={OPTIONS} value={null} onSelect={jest.fn()} />);
        expect(screen.queryByRole("radio", { checked: true })).not.toBeInTheDocument();
    });
});
