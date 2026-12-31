import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputLib } from "@/molecules/input/input-lib";

describe("InputLib", () => {
    it("ties the label to the field: name, and focus on click", async () => {
        render(<InputLib label="Name" value="" onChange={() => {}} />);
        const field = screen.getByRole("textbox", { name: "Name" });
        await userEvent.click(screen.getByText("Name"));
        expect(field).toHaveFocus();
    });

    it("keeps the required mark out of the name", () => {
        render(<InputLib label="Name" required value="" onChange={() => {}} />);
        expect(screen.getByRole("textbox", { name: "Name" })).toBeRequired();
    });

    it("gives each field its own id, unless one is passed", () => {
        render(
            <>
                <InputLib label="First" value="" onChange={() => {}} />
                <InputLib label="Second" value="" onChange={() => {}} />
                <InputLib id="third" label="Third" value="" onChange={() => {}} />
            </>,
        );
        const [first, second, third] = screen.getAllByRole("textbox");
        expect(first!.id).not.toBe(second!.id);
        expect(third).toHaveAttribute("id", "third");
    });

    it("without a label, is named by ariaLabel", () => {
        render(<InputLib ariaLabel="Year" value="" onChange={() => {}} />);
        expect(screen.getByRole("textbox", { name: "Year" })).toBeInTheDocument();
    });

    it("calls onChange with the new value", async () => {
        const onChange = jest.fn();
        render(<InputLib label="Name" value="" onChange={onChange} />);
        await userEvent.type(screen.getByLabelText("Name"), "a");
        expect(onChange).toHaveBeenCalledWith("a");
    });

    it("picks a day, within the bounds given", () => {
        const onChange = jest.fn();
        render(<InputLib label="From" type="date" min="2026-01-01" max="2026-12-31" value="" onChange={onChange} />);
        const field = screen.getByLabelText("From");
        expect(field).toHaveAttribute("min", "2026-01-01");
        expect(field).toHaveAttribute("max", "2026-12-31");
        fireEvent.change(field, { target: { value: "2026-03-04" } });
        expect(onChange).toHaveBeenCalledWith("2026-03-04");
    });
});
