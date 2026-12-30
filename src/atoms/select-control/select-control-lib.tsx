import React from "react";
import { cn } from "@/_core/utils/cn";

/** The `<select>` alone, with its native attributes: give it a name with `FormFieldLib` or `aria-label`. */
export type SelectControlLibProps = React.ComponentPropsWithRef<"select">;

export function SelectControlLib({ className, ...props }: SelectControlLibProps) {
    return <select {...props} className={cn("select-lib", className)} />;
}
