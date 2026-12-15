import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ScrollHintLib } from "@/molecules/scroll-hint/scroll-hint-lib";

describe("ScrollHintLib", () => {
    const matchMedia = (reduced: boolean) => {
        window.matchMedia = jest.fn().mockReturnValue({ matches: reduced }) as unknown as typeof window.matchMedia;
    };

    it("link named by its label towards the target anchor", () => {
        render(<ScrollHintLib target="next" label="Scroll to the news" />);

        expect(screen.getByRole("link", { name: "Scroll to the news" })).toHaveAttribute("href", "#next");
    });

    it("on click: smooth scroll to the target, instant if animations are refused", () => {
        const targetEl = document.createElement("section");
        targetEl.id = "next";
        targetEl.scrollIntoView = jest.fn();
        document.body.appendChild(targetEl);
        render(<ScrollHintLib target="next" label="Scroll" />);

        matchMedia(false);
        fireEvent.click(screen.getByRole("link", { name: "Scroll" }));
        expect(targetEl.scrollIntoView).toHaveBeenLastCalledWith({ behavior: "smooth", block: "start" });

        matchMedia(true);
        fireEvent.click(screen.getByRole("link", { name: "Scroll" }));
        expect(targetEl.scrollIntoView).toHaveBeenLastCalledWith({ behavior: "auto", block: "start" });

        targetEl.remove();
    });
});
