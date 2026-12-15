import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { TargetTotalLib } from "./target-total-lib";

function renderLib(total: number, dirty = true) {
    const onApply = jest.fn();
    const onCancel = jest.fn();
    render(<TargetTotalLib total={total} hint="Must add up to 100%." dirty={dirty} applyLabel="Apply" onApply={onApply} onCancel={onCancel} />);
    return { onApply, onCancel };
}

describe("TargetTotalLib", () => {
    it("states the gap and blocks validation until the total is reached", () => {
        renderLib(103);
        expect(screen.getByText(/Total: 103/).parentElement).toHaveTextContent("3 points too many");
        expect(screen.getByText("Must add up to 100%.")).toBeInTheDocument();
        const applyButton = screen.getByRole("button", { name: "Apply" });
        expect(applyButton).toBeDisabled();
        expect(applyButton).toHaveAccessibleDescription(/3 points too many/);
    });

    it("states what is missing, singular for one point", () => {
        renderLib(99);
        expect(screen.getByText(/Total: 99/).parentElement).toHaveTextContent("1 point missing");
    });

    it("validates and cancels when the total is exact", () => {
        const { onApply, onCancel } = renderLib(100);
        expect(screen.queryByText("Must add up to 100%.")).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", { name: "Apply" }));
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
        expect(onApply).toHaveBeenCalledTimes(1);
        expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("does not show the actions without a change", () => {
        renderLib(100, false);
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});
