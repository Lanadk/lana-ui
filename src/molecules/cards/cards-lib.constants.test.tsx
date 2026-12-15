import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { getCardsSections } from "@/molecules/cards/cards-lib.constants";

describe("library — cards", () => {
    it("every example renders something and has its usage code", () => {
        for (const section of getCardsSections()) {
            const { container, unmount } = render(<>{section.component}</>);
            expect({ title: section.title, empty: container.innerHTML === "" }).toEqual({ title: section.title, empty: false });
            expect({ title: section.title, code: section.code.trim().length > 0 }).toEqual({ title: section.title, code: true });
            unmount();
        }
    });

    it("summary list card with badges: one badge per row", () => {
        const section = getCardsSections().find((s) => s.title === "Summary list card badge usage")!;
        render(<>{section.component}</>);
        expect(screen.getAllByText("Done")).toHaveLength(2);
        expect(screen.getByText("Blocked")).toBeInTheDocument();
        expect(screen.getByText("On hold")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Text with a link" })).toHaveAttribute("href", "https://example.com");
    });
});
