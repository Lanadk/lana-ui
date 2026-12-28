import { render, screen } from "@testing-library/react";
import { SkeletonCardsLib } from "@/molecules/skeleton-cards/skeleton-cards-lib";

describe("SkeletonCardsLib", () => {
    it("announces the loading and draws the requested number of cards", () => {
        render(<SkeletonCardsLib count={2} />);

        expect(screen.getByRole("status").children).toHaveLength(2);
    });
});
