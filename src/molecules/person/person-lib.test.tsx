import { render, screen } from "@testing-library/react";
import { PersonListLib } from "@/molecules/person/person-lib";

describe("PersonListLib", () => {
    it("lists the people and mentions those not shown", () => {
        render(<PersonListLib ariaLabel="Speakers" more="+4" people={[{ id: "1", name: "Anne", tag: "Team A" }]} />);

        expect(screen.getByRole("list", { name: "Speakers" })).toBeInTheDocument();
        expect(screen.getAllByRole("listitem")).toHaveLength(2);
        expect(screen.getByText("Team A")).toBeInTheDocument();
        expect(screen.getByText("+4")).toBeInTheDocument();
    });
});
