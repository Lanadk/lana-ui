import { render, screen } from "@testing-library/react";
import { PersonLib, PersonListLib } from "@/molecules/person/person-lib";

describe("PersonListLib", () => {
    it("lists the people and mentions those not shown", () => {
        render(<PersonListLib ariaLabel="Speakers" more="+4" people={[{ id: "1", name: "Anne", tag: "Team A" }]} />);

        expect(screen.getByRole("list", { name: "Speakers" })).toBeInTheDocument();
        expect(screen.getAllByRole("listitem")).toHaveLength(2);
        expect(screen.getByText("Team A")).toBeInTheDocument();
        expect(screen.getByText("+4")).toBeInTheDocument();
    });
});

describe("PersonLib", () => {
    it.each([null, "/anne.jpg"])("can be written inside a paragraph (photo: %s)", (avatarSrc) => {
        const { container } = render(<p><PersonLib name="Anne" avatarSrc={avatarSrc} /></p>);

        expect(container.querySelector(".avatar-lib")).toBeInTheDocument();
        expect(container.querySelector("p div")).not.toBeInTheDocument();
    });
});
