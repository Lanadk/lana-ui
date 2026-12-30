import React from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterPanelLib } from "@/organisms/filter-panel/filter-panel-lib";
import { mockMatchMedia } from "@/_core/hooks/match-media.mock";

function renderPanel(props: Partial<React.ComponentProps<typeof FilterPanelLib>> = {}) {
    return render(
        <FilterPanelLib activeCount={0} {...props}>
            <label>Scope <select aria-label="Scope"><option>All</option></select></label>
        </FilterPanelLib>
    );
}

const trigger = () => screen.getByRole("button", { name: /Filter/ });

describe("FilterPanelLib", () => {
    afterEach(() => {
        document.documentElement.style.overflow = "";
    });

    describe("“Filter” button", () => {
        it("shows no counter without an active filter", () => {
            mockMatchMedia(390);
            renderPanel();
            expect(trigger()).toHaveTextContent(/^Filter$/);
        });

        it("shows the number of active filters", () => {
            mockMatchMedia(390);
            renderPanel({ activeCount: 2 });
            expect(trigger()).toHaveTextContent("Filter (2)");
        });
    });

    describe("opening and closing", () => {
        it("opens a dialog, focuses the first field and locks scrolling", async () => {
            mockMatchMedia(390);
            renderPanel();
            expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

            await userEvent.click(trigger());

            expect(screen.getByRole("dialog", { name: "Filters" })).toBeInTheDocument();
            expect(trigger()).toHaveAttribute("aria-expanded", "true");
            expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
            expect(document.documentElement.style.overflow).toBe("hidden");
        });

        it("closes with Escape and returns focus to the button", async () => {
            mockMatchMedia(390);
            renderPanel();
            await userEvent.click(trigger());

            await userEvent.keyboard("{Escape}");

            expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
            expect(trigger()).toHaveFocus();
            expect(document.documentElement.style.overflow).toBe("");
        });

        it("closes when tapping outside", async () => {
            mockMatchMedia(390);
            const { container } = renderPanel();
            await userEvent.click(trigger());

            const backdrop = container.querySelector(".filter-panel-lib__backdrop");
            expect(backdrop).not.toBeNull();
            await userEvent.click(backdrop!);

            expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
            expect(trigger()).toHaveFocus();
        });

        it("closes with the results button", async () => {
            mockMatchMedia(390);
            renderPanel({ resultLabel: "See 12 result(s)" });
            await userEvent.click(trigger());

            await userEvent.click(screen.getByRole("button", { name: "See 12 result(s)" }));

            expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        });

        it("closes when the screen reaches tablet width", async () => {
            const screenWidth = mockMatchMedia(390);
            renderPanel();
            await userEvent.click(trigger());

            act(() => screenWidth.resize(820));

            expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
            expect(document.documentElement.style.overflow).toBe("");
        });
    });

    it("keeps focus inside the panel with Tab", async () => {
        mockMatchMedia(390);
        renderPanel();
        await userEvent.click(trigger());
        const close = screen.getByRole("button", { name: "Close" });
        const lastButton = screen.getByRole("button", { name: "See results" });

        await userEvent.tab({ shift: true });
        expect(lastButton).toHaveFocus();

        await userEvent.tab();
        expect(close).toHaveFocus();
    });

    describe("Reset", () => {
        it("is absent without an active filter", async () => {
            mockMatchMedia(390);
            renderPanel({ onReset: jest.fn() });
            await userEvent.click(trigger());
            expect(screen.queryByRole("button", { name: "Reset" })).not.toBeInTheDocument();
        });

        it("calls onReset when filters are active", async () => {
            mockMatchMedia(390);
            const onReset = jest.fn();
            renderPanel({ activeCount: 1, onReset });
            await userEvent.click(trigger());

            await userEvent.click(screen.getByRole("button", { name: "Reset" }));

            expect(onReset).toHaveBeenCalledTimes(1);
        });
    });
});
