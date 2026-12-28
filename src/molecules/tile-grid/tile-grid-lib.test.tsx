import React from "react";
import { render, screen } from "@testing-library/react";
import { TileGridLib } from "@/molecules/tile-grid/tile-grid-lib";

it("counts each state in the key", () => {
    render(<TileGridLib items={[{ tone: "strong", name: "present" }, { tone: "strong", name: "present" }, { tone: "struck", name: "removed" }]} />);
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["2 present", "1 removed"]);
});
