import { fireEvent, render, screen } from "@testing-library/react";
import { ChartLegendLib, toggleLegendSelection } from "@/molecules/chart/wrapper/chart-legend-lib";

const ITEMS = [
    { id: "Alpha", label: "Alpha", color: "red" },
    { id: "Beta", label: "Beta", color: "gold" },
];

describe("ChartLegendLib", () => {
    it("plain legend without onToggle: no button", () => {
        render(<ChartLegendLib items={ITEMS} />);
        expect(screen.queryAllByRole("button")).toHaveLength(0);
    });

    it("clickable legend: toggles an item, unpicked items dimmed, “Show all”", () => {
        const onToggle = jest.fn();
        const onReset = jest.fn();
        render(<ChartLegendLib items={ITEMS} selected={["Alpha"]} onToggle={onToggle} onReset={onReset} />);

        const alpha = screen.getByRole("button", { name: "Alpha" });
        const beta = screen.getByRole("button", { name: "Beta" });
        expect(alpha.getAttribute("aria-pressed")).toBe("true");
        expect(beta.className).toContain("chart-legend-lib__item--off");

        fireEvent.click(beta);
        expect(onToggle).toHaveBeenCalledWith("Beta");
        fireEvent.click(screen.getByRole("button", { name: "Show all" }));
        expect(onReset).toHaveBeenCalled();
    });

    it("no selection: nothing dimmed, no “Show all”", () => {
        render(<ChartLegendLib items={ITEMS} selected={[]} onToggle={jest.fn()} onReset={jest.fn()} />);
        expect(screen.queryByRole("button", { name: "Show all" })).toBeNull();
        expect(screen.getByRole("button", { name: "Beta" }).className).not.toContain("--off");
    });

    it("toggleLegendSelection adds then removes", () => {
        expect(toggleLegendSelection(["Alpha"], "Beta")).toEqual(["Alpha", "Beta"]);
        expect(toggleLegendSelection(["Alpha", "Beta"], "Alpha")).toEqual(["Beta"]);
    });
});
