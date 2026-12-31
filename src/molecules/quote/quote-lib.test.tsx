import { render, screen } from "@testing-library/react";
import { QuoteLib } from "@/molecules/quote/quote-lib";

describe("QuoteLib", () => {
    it("shows the words, their author and their source", () => {
        render(<QuoteLib author="Alice Martin" source={<a href="/x">Interview</a>}>Simple words</QuoteLib>);

        expect(screen.getByRole("figure")).toHaveTextContent("AMSimple wordsAlice MartinInterview");
        expect(screen.getByText("Simple words").tagName).toBe("Q");
        expect(screen.getByRole("link", { name: "Interview" })).toHaveAttribute("href", "/x");
    });
});
