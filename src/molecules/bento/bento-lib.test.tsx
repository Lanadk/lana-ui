import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BentoGridLib, BentoTileLib } from "@/molecules/bento/bento-lib";

describe("BentoGridLib / BentoTileLib", () => {
    it("tile: size as classes, a link with href, a plain block otherwise", () => {
        render(
            <BentoGridLib columns={3}>
                <BentoTileLib colSpan={2} rowSpan={2} href="/catalogue">Link</BentoTileLib>
                <BentoTileLib variant="accent">Block</BentoTileLib>
                <BentoTileLib variant="solid">Opaque</BentoTileLib>
            </BentoGridLib>
        );
        expect(screen.getByText("Opaque")).toHaveClass("bento-tile--solid");

        const linkEl = screen.getByRole("link", { name: "Link" });
        expect(linkEl).toHaveAttribute("href", "/catalogue");
        expect(linkEl).toHaveClass("bento-tile--c2", "bento-tile--r2", "bento-tile--glass", "bento-tile--link");
        expect(screen.getByText("Block")).toHaveClass("bento-tile--accent", "bento-tile--c1");
    });

    it("loading tile: empty, hidden from screen readers, even without content", () => {
        const { container } = render(<BentoGridLib><BentoTileLib loading href="/x">Hidden</BentoTileLib></BentoGridLib>);

        const tileEl = container.querySelector(".bento-tile");
        expect(tileEl).toHaveClass("is-loading");
        expect(tileEl).toHaveAttribute("aria-hidden", "true");
        expect(screen.queryByText("Hidden")).not.toBeInTheDocument();
        expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });

    it("fill: the grid fills its container's height", () => {
        const { container, rerender } = render(<BentoGridLib><BentoTileLib>A</BentoTileLib></BentoGridLib>);
        expect(container.firstChild).not.toHaveClass("bento-lib--fill");

        rerender(<BentoGridLib fill><BentoTileLib>A</BentoTileLib></BentoGridLib>);
        expect(container.firstChild).toHaveClass("bento-lib--fill");
    });

    it("grid: column count and row height as CSS variables", () => {
        const { container } = render(<BentoGridLib columns={2} rowMinHeight={150}><BentoTileLib>A</BentoTileLib></BentoGridLib>);

        const gridEl = container.querySelector(".bento-lib__grid") as HTMLElement;
        expect(gridEl.style.getPropertyValue("--bento-columns")).toBe("2");
        expect(gridEl.style.getPropertyValue("--bento-row")).toBe("150px");
    });
});
