import React from "react";
import { render } from "@testing-library/react";
import { KpiBarCardLib } from "@/molecules/cards/kpi-bar-card/kpi-bar-card-lib";

describe("KpiBarCardLib", () => {
    it("the bar track does not have the color of the card", () => {
        const { container } = render(<KpiBarCardLib items={[{ label: "Done", value: 40 }]} />);
        const surface = (el: Element) => [...el.classList].find((c) => c.startsWith("bg-surface-"));
        const track = container.querySelector(".h-2")!;
        expect(surface(track)).toBeDefined();
        expect(surface(track)).not.toBe(surface(container.firstElementChild!));
    });
});
