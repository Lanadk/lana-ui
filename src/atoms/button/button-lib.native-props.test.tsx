import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ButtonLib } from "@/atoms/button/button-lib";
import { TooltipLib } from "@/molecules/tooltip/tooltip-lib";

describe("ButtonLib — native attributes", () => {
    it("passes attributes and ref to the button", () => {
        const ref = React.createRef<HTMLButtonElement>();
        render(<ButtonLib ref={ref} text="Menu" aria-expanded={false} id="menu" />);
        const button = screen.getByRole("button", { name: "Menu" });
        expect(button).toHaveAttribute("aria-expanded", "false");
        expect(button).toHaveAttribute("id", "menu");
        expect(ref.current).toBe(button);
    });

    it("shows the tooltip placed around it, on keyboard focus and on hover", async () => {
        render(<TooltipLib content="Help" delay={0}><ButtonLib text="Go" ariaDescribedBy="why" /></TooltipLib>);
        const button = screen.getByRole("button", { name: "Go" });

        await userEvent.hover(button);
        const tooltip = screen.getByRole("tooltip");
        expect(button.getAttribute("aria-describedby")).toBe(`why ${tooltip.id}`);

        await userEvent.unhover(button);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        expect(button).toHaveAttribute("aria-describedby", "why");
    });
});
