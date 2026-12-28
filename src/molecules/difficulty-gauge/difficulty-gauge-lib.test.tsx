import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { DifficultyGaugeLib } from "@/molecules/difficulty-gauge/difficulty-gauge-lib";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";

const bars = (container: HTMLElement) =>
    [...container.querySelectorAll<HTMLElement>(".difficulty-gauge__bar")];

describe("DifficultyGaugeLib", () => {
    it.each([
        [1, "Easy", "var(--lana-accent)"],
        [3, "Moderate", "var(--lana-accent-warm)"],
        [5, "Expert", "var(--lana-accent-danger)"],
    ] as const)("level %s: “%s”, bars filled with the level color", (level, label, color) => {
        const { container } = render(<DifficultyGaugeLib level={level} />);
        expect(screen.getByRole("img", { name: `Difficulty: ${label} (${level}/5)` })).toBeInTheDocument();
        expect(screen.getByText(label)).toBeInTheDocument();
        const filled = bars(container).filter((b) => b.style.opacity === "1");
        expect(filled).toHaveLength(level);
        expect(filled[0]!.style.backgroundColor).toBe(color);
        expect(bars(container)[4]!.style.height).toBe("22px");
    });

    it("given label, hidden label, small size and className", () => {
        const { container } = render(<DifficultyGaugeLib level={2} label="Simple" showLabel={false} size="small" className="here" />);
        expect(screen.getByRole("img", { name: "Difficulty: Simple (2/5)" })).toHaveClass("difficulty-gauge", "here");
        expect(screen.queryByText("Simple")).toBeNull();
        expect(bars(container)[0]!.style.width).toBe("3px");
        expect(bars(container)[4]!.style.height).toBe(`${22 * 0.7}px`);
    });

    it("labels from the provider", () => {
        render(
            <LanaUIProvider labels={LANA_LABELS_FR}>
                <DifficultyGaugeLib level={4} />
            </LanaUIProvider>,
        );
        expect(screen.getByRole("img", { name: "Difficulté : Avancé (4/5)" })).toBeInTheDocument();
    });
});
