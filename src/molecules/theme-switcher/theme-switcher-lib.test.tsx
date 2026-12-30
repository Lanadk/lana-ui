import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

const mockSetTheme = jest.fn();
jest.mock("next-themes", () => ({ useTheme: () => ({ theme: "light", setTheme: mockSetTheme }) }));

import { ThemeSwitcherLib } from "@/molecules/theme-switcher/theme-switcher-lib";

describe("ThemeSwitcherLib", () => {
    beforeEach(() => mockSetTheme.mockClear());

    it("groups the three themes under the name “Theme”, the current theme checked", () => {
        render(<ThemeSwitcherLib />);

        expect(screen.getByRole("radiogroup", { name: "Theme" })).toBeInTheDocument();
        expect(screen.getAllByRole("radio")).toHaveLength(3);
        expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
    });

    it("applies the chosen theme", () => {
        render(<ThemeSwitcherLib />);

        fireEvent.click(screen.getByRole("radio", { name: "Dark" }));

        expect(mockSetTheme).toHaveBeenCalledWith("dark");
    });

    it("only offers the given themes", () => {
        render(<ThemeSwitcherLib themes={["light", "dark"]} />);

        expect(screen.getAllByRole("radio").map((radio) => (radio as HTMLInputElement).value)).toEqual(["light", "dark"]);
    });

    it("vertical: announced as such", () => {
        render(<ThemeSwitcherLib orientation="vertical" />);

        expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-orientation", "vertical");
    });
});
