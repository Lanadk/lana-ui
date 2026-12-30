import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ExpandableCardLib, ExpandableCardItem } from "./expandable-card-lib";

const ITEMS: ExpandableCardItem[] = [
    {
        id: "AM5",
        label: "n° 5 (Rect)",
        context: "Article PREMIER",
        status: "Accepted",
        tone: "success",
        date: "22/06/2026",
        summary: "With this proposal.",
        href: "https://example.com/propositions/5",
    },
];

function renderCard(loadItems = jest.fn().mockResolvedValue(ITEMS)) {
    render(
        <ExpandableCardLib
            title="2026 annual budget plan"
            href="https://example.com/projets/budget-2026"
            subtitle="Yearly budget plan"
            badges={["Reviewer"]}
            stats={[
                { label: "submitted", value: 179 },
                { label: "accepted", value: 22 },
            ]}
            itemsLabel="Submitted proposals"
            loadItems={loadItems}
        />
    );
    return loadItems;
}

describe("ExpandableCardLib", () => {
    it("shows the card summary while collapsed, without loading its items", () => {
        const loadItems = renderCard();

        expect(screen.getByRole("link", { name: "2026 annual budget plan" }))
            .toHaveAttribute("href", "https://example.com/projets/budget-2026");
        expect(screen.getByText("Yearly budget plan")).toBeInTheDocument();
        expect(screen.getByText("Reviewer")).toBeInTheDocument();
        expect(screen.getByText("179")).toBeInTheDocument();
        expect(screen.getByText("accepted")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /submitted proposals/i })).toHaveAttribute("aria-expanded", "false");
        expect(screen.queryByText("n° 5 (Rect)")).not.toBeInTheDocument();
        expect(loadItems).not.toHaveBeenCalled();
    });

    it("loads and lists the items when expanded", async () => {
        renderCard();

        fireEvent.click(screen.getByRole("button", { name: /submitted proposals/i }));

        const item = await screen.findByRole("link", { name: /n° 5 \(Rect\)/ });
        expect(item).toHaveAttribute("href", "https://example.com/propositions/5");
        expect(screen.getByText("Article PREMIER")).toBeInTheDocument();
        expect(screen.getByText("Accepted")).toBeInTheDocument();
        expect(screen.getByText("With this proposal.")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /submitted proposals/i })).toHaveAttribute("aria-expanded", "true");
    });

    it("hides the items when collapsed again and does not refetch on re-expand", async () => {
        const loadItems = renderCard();
        const toggle = screen.getByRole("button", { name: /submitted proposals/i });

        fireEvent.click(toggle);
        await screen.findByText("n° 5 (Rect)");
        fireEvent.click(toggle);
        expect(screen.queryByText("n° 5 (Rect)")).not.toBeInTheDocument();

        fireEvent.click(toggle);
        expect(screen.getByText("n° 5 (Rect)")).toBeInTheDocument();
        expect(loadItems).toHaveBeenCalledTimes(1);
    });

    it("shows a loading state until the items arrive, without fetching twice", async () => {
        let resolve: (items: ExpandableCardItem[]) => void = () => {};
        const loadItems = renderCard(jest.fn(() => new Promise<ExpandableCardItem[]>((r) => { resolve = r; })));
        const toggle = screen.getByRole("button", { name: /submitted proposals/i });

        fireEvent.click(toggle);
        expect(screen.getByText("Loading…")).toBeInTheDocument();
        fireEvent.click(toggle);
        fireEvent.click(toggle);

        resolve(ITEMS);
        await screen.findByText("n° 5 (Rect)");
        expect(screen.queryByText("Loading…")).not.toBeInTheDocument();
        expect(loadItems).toHaveBeenCalledTimes(1);
    });

    it("shows an error with a retry that loads the items again", async () => {
        const loadItems = jest.fn()
            .mockRejectedValueOnce(new Error("network"))
            .mockResolvedValueOnce(ITEMS);
        renderCard(loadItems);

        fireEvent.click(screen.getByRole("button", { name: /submitted proposals/i }));
        fireEvent.click(await screen.findByRole("button", { name: "Retry" }));

        expect(await screen.findByText("n° 5 (Rect)")).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Retry" })).not.toBeInTheDocument();
    });

    it("groups the items under one heading per group, in order", async () => {
        renderCard(jest.fn().mockResolvedValue([
            { id: "A1", label: "no. 1", group: "Plan no. 1906 · round 1" },
            { id: "A2", label: "no. 2", group: "Plan no. 1906 · round 1" },
            { id: "B1", label: "n° 9", group: "Project #2247 · Second review" },
        ]));

        fireEvent.click(screen.getByRole("button", { name: /submitted proposals/i }));

        const first = await screen.findByRole("group", { name: "Plan no. 1906 · round 1 (2)" });
        expect(within(first).getAllByRole("listitem")).toHaveLength(2);
        const second = screen.getByRole("group", { name: "Project #2247 · Second review (1)" });
        expect(within(second).getByText("n° 9")).toBeInTheDocument();
    });

    it("tells the reader when there is nothing to list", async () => {
        renderCard(jest.fn().mockResolvedValue([]));

        fireEvent.click(screen.getByRole("button", { name: /submitted proposals/i }));

        expect(await screen.findByText("Nothing to show.")).toBeInTheDocument();
    });

    it("shows a group that comes back later without duplicate keys", async () => {
        const errors = jest.spyOn(console, "error").mockImplementation(() => {});
        renderCard(jest.fn().mockResolvedValue([
            { id: "1", label: "First", group: "Title I" },
            { id: "2", label: "Second", group: "Title II" },
            { id: "3", label: "Third", group: "Title I" },
        ]));
        fireEvent.click(screen.getByRole("button", { name: "Submitted proposals" }));

        expect(await screen.findAllByRole("group", { name: "Title I (1)" })).toHaveLength(2);
        expect(errors).not.toHaveBeenCalled();
        errors.mockRestore();
    });
});
