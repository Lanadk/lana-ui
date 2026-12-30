import { render, screen } from "@testing-library/react";
import { HeroPanelLib } from "@/organisms/hero-panel/hero-panel-lib";

describe("HeroPanelLib", () => {
    it("holds the page title, its eyebrow and its information", () => {
        render(<HeroPanelLib title="Title" eyebrow="Section" color="var(--c)">Detail</HeroPanelLib>);

        expect(screen.getByRole("heading", { level: 1, name: "Title" })).toBeInTheDocument();
        expect(screen.getByText("Section")).toBeInTheDocument();
        expect(screen.getByRole("banner")).toHaveTextContent("Detail");
    });
});
