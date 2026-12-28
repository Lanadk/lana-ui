import { render, screen } from "@testing-library/react";
import { LinkCardLib } from "@/molecules/link-card/link-card-lib";

describe("LinkCardLib", () => {
    it("makes the whole card clickable, with its color edge", () => {
        render(<LinkCardLib href="/x" title="Title" subtitle="Date" description="Detail" footer="3 speakers" action="Read" color="var(--c)" />);

        const link = screen.getByRole("link");
        expect(link).toHaveAttribute("href", "/x");
        expect(link).toHaveClass("link-card-lib--accent");
        expect(link).toHaveTextContent("TitleDateDetail3 speakersRead");
    });
});
