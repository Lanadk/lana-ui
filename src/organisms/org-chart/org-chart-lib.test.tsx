import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { OrgChartLib } from "@/organisms/org-chart/org-chart-lib";

describe("OrgChartLib", () => {
    it("toolbar on the controls row, attributes set on the tree container", () => {
        const { container } = render(
            <OrgChartLib
                root={{ id: "r", title: "Management", children: [{ id: "a", title: "Team A" }] }}
                showExpandControls
                toolbar={<span>Tabs</span>}
                treeProps={{ id: "tree", role: "tabpanel" }}
            />
        );

        const controls = container.querySelector(".org-chart-lib__controls")!;
        expect(controls).toHaveTextContent("Tabs");
        expect(controls).toContainElement(screen.getByRole("button", { name: "Expand all" }));
        expect(screen.getByRole("tabpanel")).toHaveAttribute("id", "tree");
        expect(screen.getByRole("tabpanel")).toHaveTextContent("Team A");
        expect(screen.getByRole("tabpanel")).not.toHaveTextContent("Tabs");
    });

    it("pyramid: leaves of the same parent in a row, stacked subtrees; same lists and collapsing", () => {
        const { container } = render(
            <OrgChartLib
                layout="pyramid"
                root={{
                    id: "r", title: "Management",
                    children: [
                        { id: "a", title: "Team A", href: "/a", children: [{ id: "a1", title: "Bruno" }, { id: "a2", title: "Chloé", note: "until 03/01/2026" }] },
                        { id: "b", variant: "group", title: "Team B", children: [{ id: "b1", title: "David" }] },
                    ],
                }}
            />
        );

        expect(container.querySelector(".org-chart-lib--pyramid")).toBeInTheDocument();
        expect(container.querySelectorAll(".org-chart-lib__pyr-children--stack")).toHaveLength(1);
        expect(container.querySelectorAll(".org-chart-lib__pyr-children--row")).toHaveLength(2);
        expect(screen.getByRole("link", { name: "Team A" })).toHaveAttribute("href", "/a");
        expect(screen.getByText("until 03/01/2026")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Collapse “Team A”" }));
        expect(screen.queryByText("Bruno")).not.toBeInTheDocument();
        expect(screen.getByText("David")).toBeInTheDocument();
    });

    it("Tree / Pyramid selector: internal state, or controlled by the page", () => {
        const root = { id: "r", title: "Management", children: [{ id: "a", title: "Team A" }] };
        const { container, rerender } = render(<OrgChartLib root={root} showLayoutToggle />);

        expect(screen.getByRole("button", { name: "Tree" })).toHaveAttribute("aria-pressed", "true");
        fireEvent.click(screen.getByRole("button", { name: "Pyramid" }));
        expect(screen.getByRole("button", { name: "Pyramid" })).toHaveAttribute("aria-pressed", "true");
        expect(container.querySelector(".org-chart-lib--pyramid")).toBeInTheDocument();

        const onLayoutChange = jest.fn();
        rerender(<OrgChartLib root={root} showLayoutToggle layout="tree" onLayoutChange={onLayoutChange} />);
        fireEvent.click(screen.getByRole("button", { name: "Pyramid" }));
        expect(onLayoutChange).toHaveBeenCalledWith("pyramid");
        // Controlled: the layout only changes if the page decides so.
        expect(container.querySelector(".org-chart-lib--tree")).toBeInTheDocument();
    });

    it("toolbar={null} reserves the (empty) row; without toolbar, no row", () => {
        const root = { id: "r", title: "Management" };
        const { container, rerender } = render(<OrgChartLib root={root} showExpandControls toolbar={null} />);
        expect(container.querySelector(".org-chart-lib__toolbar")).toBeEmptyDOMElement();

        rerender(<OrgChartLib root={root} showExpandControls />);
        expect(container.querySelector(".org-chart-lib__toolbar")).toBeNull();
    });

    it("renders the tree as nested lists, with links and notes", () => {
        render(
            <OrgChartLib
                root={{
                    id: "r", title: "Management",
                    children: [
                        { id: "a", title: "Team A", href: "/a", children: [{ id: "a1", title: "Bruno", note: "until 03/01/2026" }] },
                    ],
                }}
            />
        );

        expect(screen.getByRole("group", { name: "Management" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Team A" })).toHaveAttribute("href", "/a");
        expect(screen.getByText("until 03/01/2026")).toBeInTheDocument();
        // Two list levels: Team A, then Bruno.
        expect(screen.getAllByRole("list")).toHaveLength(2);
    });

    it("shows a long list of leaves as a grid", () => {
        const { container } = render(
            <OrgChartLib root={{ id: "r", title: "Board", children: ["A", "B", "C", "D"].map((t) => ({ id: t, title: t })) }} />
        );

        expect(container.querySelector(".org-chart-lib__children--grid")).not.toBeNull();
        expect(screen.getAllByRole("listitem")).toHaveLength(4);
    });

    it("avatar and badge", () => {
        render(
            <OrgChartLib
                root={{
                    id: "r", title: "Zoé Martin-Dubois",
                    avatar: { src: "/photo.jpg" },
                    badge: { label: "ENG", background: "#facc15", color: "#1a1a1a", title: "Team: Engineering" },
                }}
            />
        );

        expect(screen.getByText("Team: Engineering")).toHaveClass("sr-only");
        expect(screen.getByText("ENG")).toHaveAttribute("aria-hidden", "true");
        expect(document.querySelector("img")).toHaveAttribute("src", expect.stringContaining("photo.jpg"));
    });

    it("“group” variant: group label and counter, without a card", () => {
        const { container } = render(
            <OrgChartLib root={{ id: "r", title: "Management", children: [{ id: "g", variant: "group", title: "Assistants", subtitle: "1", children: [{ id: "b", title: "Bruno" }] }] }} />
        );

        expect(container.querySelector(".org-chart-lib__group")).toHaveTextContent("Assistants1");
        // Only the root and Bruno are cards.
        expect(container.querySelectorAll(".org-chart-lib__card")).toHaveLength(2);
        expect(screen.getByRole("button", { name: "Collapse “Assistants”" })).toBeInTheDocument();
    });

    const TREE = {
        id: "r", title: "Management",
        children: [{ id: "a", title: "Team A", children: [{ id: "a1", title: "Bruno" }] }],
    };

    it("each branch collapses and expands, open by default", () => {
        render(<OrgChartLib root={TREE} />);

        const button= screen.getByRole("button", { name: "Collapse “Team A”" });
        expect(button).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByText("Bruno")).toBeInTheDocument();

        fireEvent.click(button);

        expect(screen.queryByText("Bruno")).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Expand “Team A”" })).toHaveAttribute("aria-expanded", "false");
    });

    it("“Collapse all” / “Expand all”", () => {
        render(<OrgChartLib root={TREE} showExpandControls />);

        fireEvent.click(screen.getByRole("button", { name: "Collapse all" }));
        expect(screen.queryByText("Team A")).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Expand all" }));
        expect(screen.getByText("Bruno")).toBeInTheDocument();
    });

    it.each(["tree", "pyramid"] as const)("%s: two charts of the same nodes on a page do not share ids", (layout) => {
        const root = { id: "r", title: "Management", children: [{ id: "a", title: "Team A", children: [{ id: "a1", title: "Bruno" }] }] };
        render(<><OrgChartLib root={root} layout={layout} /><OrgChartLib root={root} layout={layout} /></>);

        const toggles = screen.getAllByRole("button", { name: /^Collapse/ });
        const ids = toggles.map((toggle) => toggle.getAttribute("aria-controls")!);
        expect(ids).toHaveLength(4);
        expect(new Set(ids).size).toBe(4);
        for (const id of ids) expect(document.getElementById(id)).toBeInTheDocument();
    });
});
