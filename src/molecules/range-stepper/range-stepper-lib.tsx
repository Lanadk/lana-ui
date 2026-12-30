"use client";

import React, { useId } from "react";
import { Minus, Plus } from "lucide-react";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { ButtonLib } from "@/atoms/button/button-lib";
import { cn } from "@/_core/utils/cn";

export interface RangeStepperLibProps {
    /** Setting name, the slider's label. */
    label: string;
    /** What the setting measures, under the name. */
    description?: string;
    value: number;
    /** Called with the new value, clamped between `min` and `max`. */
    onChange: (value: number) => void;
    min?: number;
    max: number;
    /** Step of the slider and the − / + buttons (default: 1). */
    step?: number;
    /** Value shown to the right of the name (e.g. "20%"). */
    valueLabel: string;
    /** Value shown dimmed (e.g. "not counted" for 0). */
    muted?: boolean;
    /** Value read by screen readers (default: `valueLabel`). */
    valueText?: string;
    /** Accessible name of the − button (default: "<label>: decrease", in the provider's language). */
    decrementLabel?: string;
    /** Accessible name of the + button (default: "<label>: increase", in the provider's language). */
    incrementLabel?: string;
    className?: string;
}

/** Number of decimals of a number, also in scientific notation (1e-7). */
function decimalsOf(n: number) {
    const [digits = "", exponent = "0"] = String(n).split("e");
    return Math.max(0, (digits.split(".")[1]?.length ?? 0) - Number(exponent));
}

/** Step before (-1) or after (1) `value`, counted from `min` like the browser's slider. */
function neighborStep(value: number, min: number, step: number, direction: -1 | 1) {
    // 0.6 / 0.1 gives 5.999…: without rounding, + would stay on 0.6.
    const position = Number(((value - min) / step).toFixed(6));
    const index = direction === 1 ? Math.floor(position) + 1 : Math.ceil(position) - 1;
    return Number((min + index * step).toFixed(Math.max(decimalsOf(min), decimalsOf(step))));
}

/**
 * RangeStepperLib
 * Setting a value with a slider, with − / + buttons to hit a precise
 * step (by finger, a slider alone rarely lands on the wanted value).
 * A value between two steps is brought back to the nearest one in the
 * button's direction.
 */
export function RangeStepperLib({
    label,
    description,
    value,
    onChange,
    min = 0,
    max,
    step = 1,
    valueLabel,
    muted = false,
    valueText,
    decrementLabel,
    incrementLabel,
    className,
}: RangeStepperLibProps) {
    const id = useId();
    const l = useLanaLabels().rangeStepper;
    const clampValue = (v: number) => Math.min(max, Math.max(min, v));
    const shownValue = clampValue(value);
    const fill = max > min ? ((shownValue - min) / (max - min)) * 100 : 0;

    return (
        <div className={cn("range-stepper", className)}>
            <div className="range-stepper__head">
                <label htmlFor={id} className="range-stepper__name">{label}</label>
                <span className={`range-stepper__value ${muted ? "range-stepper__value--muted" : ""}`}>{valueLabel}</span>
            </div>
            {description && <p className="range-stepper__text">{description}</p>}
            <div className="range-stepper__controls">
                <ButtonLib
                    icon={Minus}
                    variant="secondary"
                    size="small"
                    className="range-stepper__step"
                    ariaLabel={decrementLabel ?? l.decrease(label)}
                    disabled={value <= min}
                    onClick={() => onChange(clampValue(neighborStep(value, min, step, -1)))}
                />
                <input
                    id={id}
                    type="range"
                    className="range-stepper__slider"
                    min={min}
                    max={max}
                    step={step}
                    value={shownValue}
                    aria-valuetext={valueText ?? valueLabel}
                    onChange={(e) => onChange(clampValue(Number(e.target.value)))}
                    style={{ "--range-fill": `${fill}%` } as React.CSSProperties}
                />
                <ButtonLib
                    icon={Plus}
                    variant="secondary"
                    size="small"
                    className="range-stepper__step"
                    ariaLabel={incrementLabel ?? l.increase(label)}
                    disabled={value >= max}
                    onClick={() => onChange(clampValue(neighborStep(value, min, step, 1)))}
                />
            </div>
        </div>
    );
}
