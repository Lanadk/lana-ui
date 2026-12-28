import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { StepListLib } from "@/molecules/step-list/step-list-lib";

it("marks the current step and returns the chosen row", () => {
    const onSelect = jest.fn();
    render(<StepListLib steps={[{ title: "A", text: "a" }, { title: "B", text: "b" }]} active={0} onSelect={onSelect} />);
    const [first, second] = screen.getAllByRole("button");
    expect(first).toHaveAttribute("aria-current", "step");
    fireEvent.click(second!);
    expect(onSelect).toHaveBeenCalledWith(1, second!.parentElement);
});
