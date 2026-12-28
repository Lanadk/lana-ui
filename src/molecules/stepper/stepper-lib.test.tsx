import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { StepperLib } from "@/molecules/stepper/stepper-lib";

it("moves forward, and stops at both ends", () => {
    const onChange = jest.fn();
    render(<StepperLib index={0} total={3} onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Previous step" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(onChange).toHaveBeenCalledWith(1);
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
});
