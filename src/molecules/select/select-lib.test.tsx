import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SelectLib } from "@/molecules/select/select-lib";

describe("SelectLib", () => {
    it("ties the label to the field: name, and focus on click", async () => {
        render(<SelectLib label="Name" options={[{ value: "a", label: "A" }]} value="" onChange={() => {}} />);
        const field = screen.getByRole("combobox", { name: "Name" });
        await userEvent.click(screen.getByText("Name"));
        expect(field).toHaveFocus();
    });

    it("keeps the required mark out of the name", () => {
        render(<SelectLib label="Name" required options={[{ value: "a", label: "A" }]} value="" onChange={() => {}} />);
        expect(screen.getByRole("combobox", { name: "Name" })).toBeRequired();
    });

    it("gives each field its own id, unless one is passed", () => {
        render(
            <>
                <SelectLib label="First" options={[{ value: "a", label: "A" }]} value="" onChange={() => {}} />
                <SelectLib label="Second" options={[{ value: "a", label: "A" }]} value="" onChange={() => {}} />
                <SelectLib id="third" label="Third" options={[{ value: "a", label: "A" }]} value="" onChange={() => {}} />
            </>,
        );
        const [first, second, third] = screen.getAllByRole("combobox");
        expect(first!.id).not.toBe(second!.id);
        expect(third).toHaveAttribute("id", "third");
    });

    it("without a label, is named by ariaLabel", () => {
        render(<SelectLib ariaLabel="Year" options={[{ value: "a", label: "A" }]} value="" onChange={() => {}} />);
        expect(screen.getByRole("combobox", { name: "Year" })).toBeInTheDocument();
    });

    it("calls onChange with the new value", async () => {
        const onChange = jest.fn();
        render(<SelectLib label="Name" options={[{ value: "a", label: "A" }]} value="" onChange={onChange} />);
        await userEvent.selectOptions(screen.getByLabelText("Name"), "a");
        expect(onChange).toHaveBeenCalledWith("a");
    });
});
