import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
    activeSectionIndex,
    sectionPositions,
    scrollShare,
    ScrollProgressLib,
} from "@/organisms/scroll-progress/scroll-progress-lib";

describe("ScrollProgressLib — computations", () => {
    it("progress clamped between 0 and 1; 0 when the page does not scroll", () => {
        expect(scrollShare(500, 1000)).toBe(0.5);
        expect(scrollShare(-20, 1000)).toBe(0);
        expect(scrollShare(1200, 1000)).toBe(1);
        expect(scrollShare(0, 0)).toBe(0);
    });

    it("a section is placed where it reaches the top of the screen", () => {
        expect(sectionPositions([0, 900, 2000], 1800)).toEqual([0, 0.5, 1]);
        expect(sectionPositions([0, 400], 0)).toEqual([0, 0]);
    });

    it("active section: the last one whose start passed the mark", () => {
        expect(activeSectionIndex([0, 900, 1800], 450)).toBe(0);
        expect(activeSectionIndex([0, 900, 1800], 900)).toBe(1);
        expect(activeSectionIndex([0, 900, 1800], 2300)).toBe(2);
    });
});

describe("ScrollProgressLib", () => {
    const SECTIONS = [{ id: "a", label: "Home" }, { id: "b", label: "News" }];

    it("navigation: one link per section to its anchor, a single current section", () => {
        render(<ScrollProgressLib sections={SECTIONS} />);

        expect(screen.getByRole("navigation", { name: "Reading progress" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "#a");
        expect(screen.getByRole("link", { name: "News" })).toHaveAttribute("href", "#b");
        // jsdom does no layout (everything is at 0): only uniqueness is checked.
        expect(screen.getAllByRole("link").filter((a) => a.getAttribute("aria-current") === "location")).toHaveLength(1);
    });

    it("on click: smooth scroll to the section, instant if animations are refused", () => {
        const targetEl = document.createElement("section");
        targetEl.id = "b";
        targetEl.scrollIntoView = jest.fn();
        document.body.appendChild(targetEl);
        render(<ScrollProgressLib sections={SECTIONS} />);

        window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia;
        fireEvent.click(screen.getByRole("link", { name: "News" }));
        expect(targetEl.scrollIntoView).toHaveBeenLastCalledWith({ behavior: "smooth", block: "start" });

        window.matchMedia = jest.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
        fireEvent.click(screen.getByRole("link", { name: "News" }));
        expect(targetEl.scrollIntoView).toHaveBeenLastCalledWith({ behavior: "auto", block: "start" });

        targetEl.remove();
    });
});
