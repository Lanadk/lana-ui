import React from "react";
import { render, screen } from "@testing-library/react";
import { SummaryListCardLib } from "@/molecules/cards/summary-list-card/summary-list-card-lib";

it("shows a value or a badge at the end of each row", () => {
    render(<SummaryListCardLib title="Order" items={[{ label: "Items", value: 0 }, { label: "Status", badge: { text: "Shipped", variant: "secondary" } }]} />);
    expect(screen.getByRole("heading", { name: "Order" })).toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("Shipped")).toHaveClass("badge-lib--secondary");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
});

it("opens the links of a row in a new tab", () => {
    render(<SummaryListCardLib items={[{ label: "Invoice", value: "F-12", href: "/invoice", secondaryLink: { label: "PDF", href: "/invoice.pdf" } }]} />);
    expect(screen.getByRole("link", { name: "Invoice" })).toHaveAttribute("href", "/invoice");
    const pdf = screen.getByRole("link", { name: "PDF" });
    expect(pdf).toHaveAttribute("href", "/invoice.pdf");
    expect(pdf).toHaveAttribute("target", "_blank");
    expect(pdf).toHaveAttribute("rel", "noopener noreferrer");
});
