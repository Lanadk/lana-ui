"use client";

import React from "react";
import { InputControlLib } from "@/atoms/input-control/input-control-lib";
import { SpanLib } from "@/atoms/span/span-lib";
import { InputLib } from "@/molecules/input/input-lib";
import { SelectLib } from "@/molecules/select/select-lib";
import type { ActiveFieldFilter, FilterField } from "@/_core/filtering/filter-bar.types";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { operatorsFor } from "../filter-bar-lib.operators";
import { cn } from "@/_core/utils/cn";

export function FilterFieldRowLib({
                                   field,
                                   active,
                                   onChangeAction,
                                   className,
                               }: {
    field: FilterField;
    active: ActiveFieldFilter | undefined;
    onChangeAction: (field: string, value: ActiveFieldFilter | null) => void;
    className?: string;
}) {
    const labels = useLanaLabels();
    const l = labels.filterBar;
    const operators = operatorsFor(field.type, l.operators);
    const currentOperator = active?.operator ?? operators[0]?.value ?? "";
    const currentValue = active?.value ?? "";
    const valueLabel = l.valueLabel(field.label);

    return (
        <div className={cn("fb-field-row", className)}>
            <SpanLib className="fb-field-row__label">{field.label}</SpanLib>

            <div className="fb-field-row__operator">
                <SelectLib
                    ariaLabel={l.operatorLabel(field.label)}
                    value={currentOperator}
                    options={operators.map((op) => ({ value: op.value, label: op.label }))}
                    onChange={(val) => onChangeAction(field.field, { operator: val, value: currentValue })}
                />
            </div>

            <div className="fb-field-row__value">
                {field.type === "enum" ? (
                    <SelectLib
                        ariaLabel={valueLabel}
                        value={currentValue}
                        placeholder={labels.common.choose}
                        options={(field.enumValues ?? []).map((v) => ({ value: v, label: v }))}
                        onChange={(val) => onChangeAction(field.field, val === "" ? null : { operator: currentOperator, value: val })}
                    />
                ) : field.type === "select" ? (
                    <SelectLib
                        ariaLabel={valueLabel}
                        value={currentValue}
                        placeholder={labels.common.choose}
                        options={field.selectOptions ?? []}
                        onChange={(val) => onChangeAction(field.field, val === "" ? null : { operator: currentOperator, value: val })}
                    />
                ) : field.type === "date" ? (
                    <InputControlLib
                        type="date"
                        aria-label={valueLabel}
                        className="fb-date-input"
                        value={currentValue}
                        onChange={(e) => onChangeAction(field.field, e.target.value === "" ? null : { operator: currentOperator, value: e.target.value })}
                    />
                ) : (
                    <InputLib
                        ariaLabel={valueLabel}
                        value={currentValue}
                        placeholder={l.valuePlaceholder}
                        onChange={(val) => onChangeAction(field.field, val === "" ? null : { operator: currentOperator, value: val })}
                    />
                )}
            </div>

            <div className="fb-field-row__remove">
                <SpanLib
                    onClick={() => onChangeAction(field.field, null)}
                    ariaLabel={l.removeFilter(field.label)}
                >
                    ×
                </SpanLib>
            </div>
        </div>
    );
}