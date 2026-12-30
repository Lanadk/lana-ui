import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { FormulaLib, formulaToText } from "@/molecules/formula/formula-lib";

describe("FormulaLib", () => {
    it("renders the fraction, the subscripts and the legend", () => {
        const { container } = render(
            <FormulaLib
                label="Attendance rate"
                result="τ"
                numerator="Σ_{d,j} P_{d,j}"
                denominator="Σ_{d,j} A_{d,j}"
                factor="× 100"
                legend={[{ symbol: "A_{d,j}", description: "1 if person d is expected on day j" }]}
                note="Rounded to 1 decimal."
            />
        );

        expect(screen.getByText("Attendance rate")).toBeInTheDocument();
        expect(screen.getByRole("math")).toHaveAttribute("aria-label", "τ equals Σ subscript d,j P subscript d,j divided by Σ subscript d,j A subscript d,j × 100");
        expect(container.querySelectorAll("sub").length).toBe(5);
        expect(screen.getByText("1 if person d is expected on day j")).toBeInTheDocument();
        expect(screen.getByText("Rounded to 1 decimal.")).toBeInTheDocument();
    });

    it("without a denominator, shows the expression alone", () => {
        render(<FormulaLib result="N" numerator="Σ_{d} 1" legend={[]} />);
        expect(screen.getByRole("math")).toHaveAttribute("aria-label", "N equals Σ subscript d 1");
    });

    it("formulaToText reads subscripts and superscripts", () => {
        expect(formulaToText("x^{2} + y_{i}")).toBe("x superscript 2 + y subscript i");
    });

    it("nested subscript: braces are matched by depth, none is shown", () => {
        const { container } = render(<FormulaLib result="τ_{m}" numerator="Σ_{s ∈ S_{m}} V_{s}" legend={[]} />);
        const math = screen.getByRole("math");

        expect(math.textContent).not.toMatch(/[{}]/);
        const outer = container.querySelector("sub sub")!.parentElement!;
        expect(outer.textContent).toBe("s ∈ Sm");
        expect(container.querySelector("sub sub")!.textContent).toBe("m");
        expect(formulaToText("Σ_{s ∈ S_{m}} V_{s}")).toBe("Σ subscript s ∈ S subscript m V subscript s");
    });

    it("descriptions and note: subscripts are formatted, no brace of the syntax is shown", () => {
        const { container } = render(
            <FormulaLib result="τ" numerator="1" legend={[{ symbol: "A", description: "expected day: S_{j} ∧ M_{d,j}" }]} note="Presence P_{d,j}, except {vote}." />
        );

        expect(container.querySelector("dd")!.textContent).toBe("expected day: Sj ∧ Md,j");
        expect(container.querySelector("dd sub")).toBeInTheDocument();
        expect(container.querySelector("p")!.textContent).toBe("Presence Pd,j, except {vote}.");
    });

    it("a brace without _ or ^ before it stays text", () => {
        expect(formulaToText("v ∈ {yes, no}")).toBe("v ∈ {yes, no}");
    });

    it("braces never closed, or nested without end, stay text", () => {
        expect(formulaToText("a_{b")).toBe("a_{b");
        const unclosed = "_{".repeat(100_000);
        expect(formulaToText(unclosed)).toBe(unclosed);
        expect(formulaToText("_{".repeat(100_000) + "}".repeat(100_000))).toContain("_{_{");
    });
});
