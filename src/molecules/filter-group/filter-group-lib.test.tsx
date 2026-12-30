import React from "react";
import { render, screen, within } from "@testing-library/react";
import { FilterGroupLib } from "@/molecules/filter-group/filter-group-lib";

it("names the group of controls after its label", () => {
    render(<><FilterGroupLib label="Region"><button>North</button></FilterGroupLib><FilterGroupLib label="Year"><button>2026</button></FilterGroupLib></>);
    expect(within(screen.getByRole("group", { name: "Region" })).getByRole("button", { name: "North" })).toBeInTheDocument();
    expect(within(screen.getByRole("group", { name: "Year" })).getByRole("button", { name: "2026" })).toBeInTheDocument();
});
