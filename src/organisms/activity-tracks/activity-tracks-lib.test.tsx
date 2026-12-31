import { render, screen, within } from "@testing-library/react";
import { ActivityTracksLib } from "@/organisms/activity-tracks/activity-tracks-lib";

const points = [
    { date: "2026-10-14", value: 18, category: "a" },
    { date: "2026-10-14", value: 6, category: "b" },
    { date: "2026-10-20", value: 3, category: "a" },
    { date: "2026-10-21", value: 0, category: "a" },
];

describe("ActivityTracksLib", () => {
    it("adds up the values of a day and leaves empty days out of the list", () => {
        render(<ActivityTracksLib ariaLabel="Launch" start="2026-10-01" end="2026-11-05" tracks={[{ id: "t", label: "Calls", detail: "27", points }]} />);

        const bars = within(screen.getByRole("list", { name: "Calls" })).getAllByRole("listitem");
        expect(bars.map((bar) => bar.title)).toEqual(["10/14/2026 : 24", "10/20/2026 : 3"]);
    });

    it("adds up per week over a long period", () => {
        render(<ActivityTracksLib ariaLabel="Launch" start="2026-01-01" end="2026-11-05" tracks={[{ id: "t", label: "Calls", points }]} />);
        expect(screen.getByTitle("Week of 10/12/2026 : 24")).toBeInTheDocument();
    });

    it("explains the colors in a legend", () => {
        render(<ActivityTracksLib ariaLabel="Launch" start="2026-10-01" end="2026-11-05" categories={[{ id: "a", label: "Support", color: "red" }]} tracks={[]} />);
        expect(screen.getByText("Support")).toBeInTheDocument();
    });

    it("shows nothing without a valid period", () => {
        const { container } = render(<ActivityTracksLib ariaLabel="Launch" start="soon" end="2026-11-05" tracks={[]} />);
        expect(container).toBeEmptyDOMElement();
    });
});
