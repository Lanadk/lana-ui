import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProportionBarLib } from "@/molecules/proportion-bar/proportion-bar-lib";

describe("ProportionBarLib", () => {
    const segments = [
        { id: "a", label: "Promotion", value: 30, color: "var(--lana-chart-1)" },
        { id: "b", label: "Transfer", value: 10, color: "var(--lana-chart-2)" },
        { id: "c", label: "Departure", value: 0, color: "var(--lana-chart-3)" },
    ];

    it("legend: label, value and share of each non-empty segment", () => {
        render(<ProportionBarLib segments={segments} ariaLabel="Breakdown of arrivals" />);

        expect(screen.getByRole("figure", { name: "Breakdown of arrivals" })).toBeInTheDocument();
        const items = screen.getAllByRole("listitem");
        expect(items).toHaveLength(2);
        expect(items[0]).toHaveTextContent("Promotion");
        expect(items[0]).toHaveTextContent("30");
        expect(items[0]).toHaveTextContent("75");
        expect(items[1]).toHaveTextContent("25");
    });

    it("nothing when the total is zero", () => {
        const { container } = render(<ProportionBarLib segments={[{ id: "a", label: "A", value: 0, color: "red" }]} ariaLabel="Empty" />);

        expect(container).toBeEmptyDOMElement();
    });
});
