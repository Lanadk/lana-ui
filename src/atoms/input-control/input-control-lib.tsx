import React from "react";
import { cn } from "@/_core/utils/cn";

/** The `<input>` alone, with its native attributes: give it a name with `FormFieldLib` or `aria-label`. */
export type InputControlLibProps = React.ComponentPropsWithRef<"input">;

export function InputControlLib({ className, ...props }: InputControlLibProps) {
    return <input {...props} className={cn("input-lib", className)} />;
}
