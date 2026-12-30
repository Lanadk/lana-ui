import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BadgeLib } from "@/atoms/badge/badge-lib";

describe("BadgeLib", () => {
    it("applies the variant class", () => {
        render(<BadgeLib text="Reviewer" variant="primary" />);

        expect(screen.getByText("Reviewer")).toHaveClass("badge-lib", "badge-lib--primary");
    });

    it("uses only the base class for a custom badge, its colors coming from style", () => {
        render(<BadgeLib text="Approved" style={{ color: "white", backgroundColor: "rgb(22, 163, 74)" }} />);
        const badge = screen.getByText("Approved");

        expect(badge).toHaveAttribute("class", "badge-lib");
        expect(badge).toHaveStyle({ backgroundColor: "rgb(22, 163, 74)" });
    });

    it("is a primary badge without a variant", () => {
        render(<BadgeLib text="Done" />);

        expect(screen.getByText("Done")).toHaveAttribute("class", "badge-lib badge-lib--primary");
    });
});
