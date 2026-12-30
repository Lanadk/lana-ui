import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// The library's own sizes (see `@theme` in utilities.css): unknown to tailwind-merge,
// `text-caption` would pass for a color and be dropped next to `text-main`.
const twMerge = extendTailwindMerge({
    extend: { classGroups: { "font-size": [{ text: ["caption", "small", "body", "lead", "title", "kpi"] }] } },
})

/** Joins classes; the last one wins between two Tailwind classes that set the same thing. */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
