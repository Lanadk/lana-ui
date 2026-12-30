import { render, screen } from "@testing-library/react";
import { Users } from "lucide-react";
import type { AnchorSection } from "@/organisms/anchor-section/anchor.types";
import { AnchorLayoutFixHeader } from "@/template/anchor-layout/anchor-layout-fix-header";
import { AnchorLayoutLib } from "@/template/anchor-layout/anchor-layout-lib";
import { TabLayoutLib } from "@/template/tab-layout/tab-layout-lib";

const SECTIONS: AnchorSection[] = [{ id: "team", label: "Team", icon: Users }];

describe("AnchorLayoutLib", () => {
    it("shows the title, the nav, the bar and the content", () => {
        render(<AnchorLayoutLib title="Page" subtitle="About it" sections={SECTIONS} fixedBar={<p>Search</p>}>Content</AnchorLayoutLib>);
        expect(screen.getByRole("heading", { name: "Page" })).toBeInTheDocument();
        expect(screen.getByText("About it")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Team" })).toHaveAttribute("href", "#team");
        expect(screen.getByText("Search")).toBeInTheDocument();
        expect(screen.getByText("Content")).toBeInTheDocument();
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("replaces the title with a custom header", () => {
        render(<AnchorLayoutLib header={<p>Custom</p>} title="Page" sections={SECTIONS}>Content</AnchorLayoutLib>);
        expect(screen.getByText("Custom")).toBeInTheDocument();
        expect(screen.queryByText("Page")).not.toBeInTheDocument();
    });

    it("opens the table of contents from a bar with mobileMenu", () => {
        render(<AnchorLayoutLib title="Page" sections={SECTIONS} mobileMenu>Content</AnchorLayoutLib>);
        expect(screen.getByRole("button", { name: /Team/ })).toHaveAttribute("aria-haspopup", "dialog");
    });

    it("has neither nav nor menu without sections", () => {
        render(<AnchorLayoutLib title="Page" sections={[]} mobileMenu>Content</AnchorLayoutLib>);
        expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("requires a title or a header", () => {
        // @ts-expect-error neither title nor header
        const anchors = <AnchorLayoutLib sections={SECTIONS}>Content</AnchorLayoutLib>;
        // @ts-expect-error neither title nor header
        const tabs = <TabLayoutLib sections={SECTIONS}>Content</TabLayoutLib>;
        expect([anchors, tabs]).toHaveLength(2);
    });

    it("renders the same page under its deprecated name", () => {
        const props = { title: "Page", subtitle: "About it", collapsibleSubtitle: true, sections: SECTIONS, fixedBar: <p>Search</p>, children: "Content" };
        const { container: merged } = render(<AnchorLayoutLib {...props} />);
        const { container: old } = render(<AnchorLayoutFixHeader {...props} />);
        const withoutIds = (html: string) => html.replace(/(id|aria-controls)="[^"]*"/g, "");
        expect(withoutIds(old.innerHTML)).toBe(withoutIds(merged.innerHTML));
    });
});
