import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { AccordionLib } from "@/molecules/accordion/accordion-lib";

const ITEMS = [
    { id: "a", title: "First", content: <p>Content A</p> },
    { id: "b", title: "Second", hint: "2 formulas", content: <p>Content B</p> },
];

describe("AccordionLib", () => {
    it("closed by default, opens and closes on click", () => {
        render(<AccordionLib items={ITEMS} />);
        const header = screen.getByRole("button", { name: "First" });

        expect(header).toHaveAttribute("aria-expanded", "false");
        expect(screen.queryByText("Content A")).not.toBeInTheDocument();

        fireEvent.click(header);
        expect(header).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByRole("region", { name: "First" })).toHaveTextContent("Content A");

        fireEvent.click(header);
        expect(header).toHaveAttribute("aria-expanded", "false");
    });

    it("several panels open by default; only one with multiple={false}", () => {
        const { unmount } = render(<AccordionLib items={ITEMS} />);
        fireEvent.click(screen.getByRole("button", { name: "First" }));
        fireEvent.click(screen.getByRole("button", { name: /Second/ }));
        expect(screen.getByText("Content A")).toBeInTheDocument();
        expect(screen.getByText("Content B")).toBeInTheDocument();
        unmount();

        render(<AccordionLib items={ITEMS} multiple={false} defaultOpenIds={["a"]} />);
        expect(screen.getByText("Content A")).toBeInTheDocument();
        fireEvent.click(screen.getByRole("button", { name: /Second/ }));
        expect(screen.queryByText("Content A")).not.toBeInTheDocument();
        expect(screen.getByText("Content B")).toBeInTheDocument();
    });

    it("up / down arrows move the focus between headers", () => {
        render(<AccordionLib items={ITEMS} />);
        const premier = screen.getByRole("button", { name: "First" });
        premier.focus();

        fireEvent.keyDown(premier, { key: "ArrowDown" });
        expect(screen.getByRole("button", { name: /Second/ })).toHaveFocus();

        fireEvent.keyDown(document.activeElement!, { key: "ArrowDown" });
        expect(premier).toHaveFocus();
    });
});
