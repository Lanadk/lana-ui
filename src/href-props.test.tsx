import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as lib from "@/index";

/** Every component that writes an address it receives in a link. */
const ELEMENTS: Record<string, (href: string) => React.ReactElement> = {
    BackLinkLib: (href) => <lib.BackLinkLib href={href} label="Name" />,
    BentoTileLib: (href) => <lib.BentoTileLib href={href}>Name</lib.BentoTileLib>,
    LinkCardLib: (href) => <lib.LinkCardLib href={href} title="Name" />,
    SummaryListCardLib: (href) => <lib.SummaryListCardLib items={[{ label: "Name", value: 1, href }]} />,
    "SummaryListCardLib secondaryLink": (href) => <lib.SummaryListCardLib items={[{ label: "A", value: 1, secondaryLink: { label: "Name", href } }]} />,
    CodeViewerLib: (href) => <lib.CodeViewerLib code={null} language="sql" fileName="a.sql" link={{ href, label: "Name" }} />,
    ConversationLib: (href) => <lib.ConversationLib messages={[{ id: "a", author: "Name", text: "Hello", href }]} />,
    ExpandableCardLib: (href) => <lib.ExpandableCardLib title="Name" href={href} itemsLabel="Items" loadItems={async () => []} />,
    OrgChartLib: (href) => <lib.OrgChartLib root={{ id: "a", title: "Name", href }} />,
    TimelineLib: (href) => <lib.TimelineLib start="2026-01-01" end="2026-12-31" lanes={[{ id: "a", label: "A", color: "red", periods: [{ id: "a", label: "Name", start: "2026-01-01", end: null, href }] }]} />,
};
const hrefs = (container: HTMLElement) => [...container.querySelectorAll("a")].map((link) => link.getAttribute("href"));

describe("href props", () => {
    it.each(Object.entries(ELEMENTS))("%s keeps a page and ignores a data: address, not its text", (_, element) => {
        expect(hrefs(render(element("/page")).container)).toEqual(["/page"]);
        const { container } = render(element("data:text/html,a"));
        expect(hrefs(container).filter((href) => href !== null && href !== "#")).toEqual([]);
        expect(container).toHaveTextContent("Name");
    });

    it("the items of ExpandableCardLib too", async () => {
        const loadItems = async () => [{ id: "a", label: "Good", href: "/page" }, { id: "b", label: "Bad", href: "data:text/html,a" }];
        const { container } = render(<lib.ExpandableCardLib title="Title" itemsLabel="Items" loadItems={loadItems} />);
        await userEvent.click(screen.getByRole("button", { name: "Items" }));
        expect(await screen.findByText("Bad")).toBeInTheDocument();
        expect(hrefs(container)).toEqual(["/page"]);
    });

    it("a linkAs component never receives a javascript: address", () => {
        const received: unknown[] = [];
        const Link = ({ href, children }: { href?: string; children: React.ReactNode }) => {
            received.push(href);
            return <span>{children}</span>;
        };
        render(<lib.LinkCardLib href="javascript:alert(1)" title="Title" linkAs={Link} />);
        render(<lib.ConversationLib messages={[{ id: "a", author: "Ada", text: "Hello", href: "javascript:alert(1)" }]} linkAs={Link} />);
        expect(received).toEqual(["#"]);
    });
});
