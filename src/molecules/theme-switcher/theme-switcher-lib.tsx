"use client"

import { useTheme } from 'next-themes'
import { useEffect, useId, useState, type CSSProperties } from 'react'
import type { IconType } from "react-icons"
import { FaAccessibleIcon, FaLightbulb, FaMoon } from "react-icons/fa"
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider"
import { cn } from "@/_core/utils/cn";

export type ThemeSwitcherTheme = "light" | "dark" | "accessible"

const THEMES: { value: ThemeSwitcherTheme; icon: IconType }[] = [
    { value: "light", icon: FaLightbulb },
    { value: "dark", icon: FaMoon },
    { value: "accessible", icon: FaAccessibleIcon },
]

export interface ThemeSwitcherLibProps {
    /** Themes offered, among those given to the `ThemeProvider` of `next-themes` (default: all three). */
    themes?: ThemeSwitcherTheme[];
    /** `vertical` for a narrow column (e.g. collapsed sidebar). */
    orientation?: "horizontal" | "vertical";
    className?: string;
}

/**
 * Switches theme without transitions: otherwise every animated element (button, tile, and above all
 * MUI charts, which animate `fill`) fades to its new colors at its own speed.
 * The `theme-switching` class turns transitions off; it is removed only after
 * a forced style recalculation (`offsetHeight`) with the new theme class set. Removed
 * before that recalculation (after a few frames, or with `disableTransitionOnChange` from
 * next-themes), the browser sees the color change with transitions back on.
 */
function switchTheme(setTheme: (theme: ThemeSwitcherTheme) => void, theme: ThemeSwitcherTheme) {
    const root = document.documentElement;
    const finish = () => {
        void root.offsetHeight;
        root.classList.remove("theme-switching");
    };
    root.classList.add("theme-switching");
    if (root.classList.contains(theme)) {
        setTheme(theme);
        finish();
        return;
    }
    // next-themes sets the theme class in an effect, after this click handler.
    // Safety net: if the class never comes, transitions (hovers…) do not stay off.
    const fallback = setTimeout(() => {
        observer.disconnect();
        finish();
    }, 500);
    const observer = new MutationObserver(() => {
        if (!root.classList.contains(theme)) return;
        observer.disconnect();
        clearTimeout(fallback);
        finish();
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    setTheme(theme);
}

/**
 * Theme selector (Light, Dark, Accessible): icon radio buttons,
 * with an indicator sliding to the chosen theme. No panel to open:
 * it fits in the sidebar, expanded (horizontal) or collapsed (vertical).
 */
export function ThemeSwitcherLib({ themes, orientation = "horizontal", className }: ThemeSwitcherLibProps) {
    const [mounted, setMounted] = useState(false)
    const { theme, setTheme } = useTheme()
    const name = useId()
    const labels = useLanaLabels().themeSwitcher

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
    }, [])

    // The theme is only known on mount (localStorage): nothing is checked before, for an identical server render.
    const offered = themes ? THEMES.filter((t) => themes.includes(t.value)) : THEMES
    const activeIndex = mounted ? offered.findIndex((t) => t.value === theme) : -1

    return (
        <div
            role="radiogroup"
            aria-label={labels.ariaLabel}
            aria-orientation={orientation}
            className={cn("theme-switch", orientation === "vertical" && "theme-switch--vertical", className)}
        >
            {activeIndex >= 0 && (
                // Remounted on orientation change, otherwise it would slide diagonally from one axis to the other.
                <span
                    key={orientation}
                    aria-hidden="true"
                    className="theme-switch__indicator"
                    style={{ "--theme-index": activeIndex } as CSSProperties}
                />
            )}
            {offered.map(({ value, icon: Icon }) => {
                const label = labels[value]
                return (
                <label key={value} title={label} className="theme-switch__option">
                    <input
                        type="radio"
                        name={name}
                        value={value}
                        checked={mounted && theme === value}
                        onChange={() => switchTheme(setTheme, value)}
                        className="sr-only"
                    />
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                </label>
                )
            })}
        </div>
    )
}
