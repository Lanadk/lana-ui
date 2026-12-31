import { render, screen, within } from "@testing-library/react";
import { JourneyLib, type JourneyStep } from "@/molecules/journey/journey-lib";

const steps: JourneyStep[] = [
    { id: "1", lane: "a", label: "First", detail: "Approved", state: "done" },
    { id: "2", lane: "b", label: "Second", state: "current" },
    { id: "3", lane: "a", label: "Third", state: "upcoming" },
];

describe("JourneyLib", () => {
    it("lists the steps in order and says where things stand", () => {
        render(<JourneyLib ariaLabel="Order" steps={steps} />);

        const items = within(screen.getByRole("list", { name: "Order" })).getAllByRole("listitem");
        expect(items.map((item) => item.textContent)).toEqual(["FirstApproved", "Secondin progress", "Thirdto come"]);
        expect(items[1]).toHaveAttribute("aria-current", "step");
    });

    it("puts each step on the row of its lane, and names the lane", () => {
        render(<JourneyLib ariaLabel="Order" steps={steps} lanes={[{ id: "a", label: "Team A" }, { id: "b", label: "Team B" }]} />);

        const items = screen.getAllByRole("listitem");
        expect(items.map((item) => item.style.gridRow)).toEqual(["1", "2", "1"]);
        expect(items[1]).toHaveTextContent("Team BSecond");
    });

    it("marks a setback apart from a failure", () => {
        render(<JourneyLib ariaLabel="Order" steps={[{ id: "1", label: "Talks", detail: "No agreement", state: "done", tone: "warning" }]} />);
        expect(screen.getByRole("listitem")).toHaveClass("journey-lib__step--warning");
    });

    it("keeps a step whose lane is unknown", () => {
        render(<JourneyLib ariaLabel="Order" steps={[{ id: "1", lane: "x", label: "Lost", state: "done" }]} lanes={[{ id: "a", label: "Team A" }]} />);
        expect(screen.getByRole("listitem")).toHaveTextContent("Lost");
    });
});
