"use client";

import React from "react";
import { useOverflowsX } from "@/_core/hooks/use-overflows-x";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export type JourneyStep = {
    id: string;
    label: string;
    /** Second line: a date, a result. */
    detail?: string;
    state: "done" | "current" | "upcoming";
    /** Outcome of a finished step (default: `success`). */
    tone?: "success" | "warning" | "danger" | "neutral";
    /** Id of the lane the step takes place in, when there are `lanes`. */
    lane?: string;
};

export interface JourneyLibProps {
    /** Steps in the order they happen. */
    steps: JourneyStep[];
    /** Rows of the journey, when it goes back and forth between several places or teams. */
    lanes?: { id: string; label: string }[];
    /** Accessible name of the journey. */
    ariaLabel: string;
    className?: string;
}

/**
 * The stages something goes through, and where it stands now. With `lanes`, each step
 * sits on the row of its lane and the line goes from one to the other. On phones, the
 * steps are stacked and the lane is written above the step.
 */
export function JourneyLib({ steps, lanes, ariaLabel, className }: Readonly<JourneyLibProps>) {
    const labels = useLanaLabels().journey;
    const [scroller, overflows] = useOverflowsX();
    const rowOf = (step: JourneyStep | undefined) => Math.max(lanes?.findIndex((lane) => lane.id === step?.lane) ?? 0, 0);

    return (
        <div
            ref={scroller}
            className={cn("journey-lib", lanes && "journey-lib--lanes", className)}
            // A keyboard only scrolls an area that takes focus.
            {...(overflows ? { tabIndex: 0, role: "region", "aria-label": ariaLabel } : {})}
        >
            {lanes && (
                <div className="journey-lib__lanes" aria-hidden="true">
                    {lanes.map((lane) => <span key={lane.id}>{lane.label}</span>)}
                </div>
            )}
            <ol className="journey-lib__steps" aria-label={ariaLabel}>
                {steps.map((step, i) => {
                    const row = rowOf(step);
                    const climb = i > 0 ? row - rowOf(steps[i - 1]) : 0;
                    const lane = lanes?.[row]?.label;
                    const next = steps[i + 1];
                    return (
                        <li
                            key={step.id}
                            className={cn("journey-lib__step", `journey-lib__step--${step.state}`, `journey-lib__step--${step.tone ?? "success"}`)}
                            aria-current={step.state === "current" ? "step" : undefined}
                            style={{ gridColumn: i + 1, gridRow: row + 1 }}
                        >
                            {climb !== 0 && (
                                <span
                                    aria-hidden="true"
                                    className={cn("journey-lib__turn", climb > 0 ? "journey-lib__turn--down" : "journey-lib__turn--up", step.state !== "done" && "journey-lib__line--ahead")}
                                    style={{ "--journey-climb": Math.abs(climb) } as React.CSSProperties}
                                />
                            )}
                            {next && <span aria-hidden="true" className={cn("journey-lib__line", next.state !== "done" && "journey-lib__line--ahead")} />}
                            <span aria-hidden="true" className="journey-lib__dot" />
                            <span className="journey-lib__text">
                                {lane && <span className="journey-lib__lane">{lane}</span>}
                                <span className="journey-lib__label">{step.label}</span>
                                {step.detail && <span className="journey-lib__detail">{step.detail}</span>}
                                {step.state !== "done" && <span className="sr-only">{labels[step.state]}</span>}
                            </span>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
