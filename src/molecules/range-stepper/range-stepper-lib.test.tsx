import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { RangeStepperLib } from "./range-stepper-lib";

function renderLib(value: number, props: Partial<React.ComponentProps<typeof RangeStepperLib>> = {}) {
    const onChange = jest.fn();
    render(<RangeStepperLib label="Weight" value={value} onChange={onChange} max={50} valueLabel={`${value} %`} {...props} />);
    return onChange;
}

describe("RangeStepperLib", () => {
    it("labels the slider and announces its value", () => {
        renderLib(20, { valueText: "20% of the score" });
        const slider = screen.getByRole("slider", { name: "Weight" });
        expect(slider).toHaveValue("20");
        expect(slider).toHaveAttribute("aria-valuetext", "20% of the score");
    });

    it("− and + bring a decimal value back to the neighboring whole step", () => {
        const onChange = renderLib(21.2);
        fireEvent.click(screen.getByRole("button", { name: "Weight: decrease" }));
        expect(onChange).toHaveBeenLastCalledWith(21);
        fireEvent.click(screen.getByRole("button", { name: "Weight: increase" }));
        expect(onChange).toHaveBeenLastCalledWith(22);
    });

    it("respects the step and the bounds", () => {
        const onChange = renderLib(45, { step: 5, min: 5 });
        fireEvent.click(screen.getByRole("button", { name: "Weight: increase" }));
        expect(onChange).toHaveBeenLastCalledWith(50);
        fireEvent.change(screen.getByRole("slider"), { target: { value: "0" } });
        expect(onChange).toHaveBeenLastCalledWith(5);
    });

    it("disables − at the minimum and + at the maximum", () => {
        renderLib(0, { decrementLabel: "one less" });
        expect(screen.getByRole("button", { name: "one less" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Weight: increase" })).toBeEnabled();
    });

    it("names the buttons in the language of the provider; the props keep precedence", () => {
        render(
            <LanaUIProvider base={LANA_LABELS_FR}>
                <RangeStepperLib label="Poids" value={20} onChange={jest.fn()} max={50} valueLabel="20 %" />
                <RangeStepperLib label="Taille" value={20} onChange={jest.fn()} max={50} valueLabel="20 %" incrementLabel="Un de plus" />
            </LanaUIProvider>,
        );
        const names = screen.getAllByRole("button").map((button) => button.getAttribute("aria-label"));
        expect(names).toEqual(["Poids : diminuer", "Poids : augmenter", "Taille : diminuer", "Un de plus"]);
    });
});
