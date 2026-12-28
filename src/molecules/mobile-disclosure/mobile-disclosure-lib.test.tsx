import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MobileDisclosureLib } from "@/molecules/mobile-disclosure/mobile-disclosure-lib";

it("unfolds on click, and stays visible on large screens", () => {
    render(<MobileDisclosureLib><p>Detail</p></MobileDisclosureLib>);
    const zone = screen.getByText("Detail").parentElement!;
    expect(zone).toHaveClass("hidden", "lg:block");
    fireEvent.click(screen.getByRole("button", { name: "Details +" }));
    expect(zone).not.toHaveClass("hidden");
    expect(screen.getByRole("button", { name: "Hide details −" })).toHaveAttribute("aria-expanded", "true");
});

it("uses the given labels", () => {
    render(<MobileDisclosureLib showLabel="Read" hideLabel="Fold"><p>Answer</p></MobileDisclosureLib>);
    fireEvent.click(screen.getByRole("button", { name: "Read" }));
    expect(screen.getByRole("button", { name: "Fold" })).toBeInTheDocument();
});
