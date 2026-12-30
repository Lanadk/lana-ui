import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { BareButtonLib } from "./bare-button-lib";

describe("BareButtonLib", () => {
    it("renders a button that does not submit a form, with its content", () => {
        render(<BareButtonLib aria-label="Badge">content</BareButtonLib>);
        const button = screen.getByRole("button", { name: "Badge" });
        expect(button).toHaveAttribute("type", "button");
        expect(button).toHaveTextContent("content");
    });

    it("forwards the listeners and adds the given class", () => {
        const onFocus = jest.fn();
        render(<BareButtonLib className="extra" onFocus={onFocus}>x</BareButtonLib>);
        const button = screen.getByRole("button");
        fireEvent.focus(button);
        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(button).toHaveClass("bare-button-lib", "extra");
    });

    it("gives access to the button through ref", () => {
        const ref = React.createRef<HTMLButtonElement>();
        render(<BareButtonLib ref={ref}>x</BareButtonLib>);
        expect(ref.current).toBe(screen.getByRole("button"));
    });
});
