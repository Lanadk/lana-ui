"use client";

import React, { useId } from "react";
import { cn } from "@/_core/utils/cn";

export interface FormFieldLibProps {
    /** Id of the control (default: generated). */
    id?: string;
    /** Label shown above the control, tied to it. */
    label?: string;
    /** Shows the required mark; the control sets its own `required` attribute. */
    required?: boolean;
    className?: string;
    labelClassName?: string;
    /** Renders the control, which must carry this id. */
    children: (id: string) => React.ReactNode;
}

export function FormFieldLib({ id, label, required = false, className, labelClassName, children }: Readonly<FormFieldLibProps>) {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    return (
        <div className={cn("form-field", className)}>
            {label && (
                <label htmlFor={controlId} className={cn("form-field__label", labelClassName)}>
                    {label}
                    {required && <span className="form-field__required" aria-hidden="true">*</span>}
                </label>
            )}
            {children(controlId)}
        </div>
    );
}
