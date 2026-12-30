import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InputControlLib } from "@/atoms/input-control/input-control-lib";
import { SelectControlLib } from "@/atoms/select-control/select-control-lib";
import { FormFieldLib } from "@/molecules/form-field/form-field-lib";

describe("FormFieldLib", () => {
    it("names the control and gives it the focus on a label click", async () => {
        render(<FormFieldLib label="Start" required>{(id) => <InputControlLib id={id} type="text" required />}</FormFieldLib>);
        await userEvent.click(screen.getByText("Start"));
        expect(screen.getByRole("textbox", { name: "Start" })).toHaveFocus();
    });

    it("uses the id it is given", () => {
        render(<FormFieldLib id="size" label="Size">{(id) => <SelectControlLib id={id}><option>Small</option></SelectControlLib>}</FormFieldLib>);
        expect(screen.getByRole("combobox", { name: "Size" })).toHaveAttribute("id", "size");
    });

    it("renders the control alone without a label", () => {
        const { container } = render(<FormFieldLib>{(id) => <InputControlLib id={id} aria-label="Name" />}</FormFieldLib>);
        expect(container.querySelector("label")).toBeNull();
        expect(screen.getByRole("textbox", { name: "Name" })).toBeInTheDocument();
    });
});

describe("InputControlLib, SelectControlLib", () => {
    it("pass native attributes and ref", () => {
        const input = React.createRef<HTMLInputElement>();
        const select = React.createRef<HTMLSelectElement>();
        render(<><InputControlLib ref={input} type="date" className="wide" /><SelectControlLib ref={select} name="size" className="wide" /></>);
        expect(input.current).toHaveAttribute("type", "date");
        expect(input.current).toHaveClass("input-lib", "wide");
        expect(select.current).toHaveAttribute("name", "size");
        expect(select.current).toHaveClass("select-lib", "wide");
    });
});
