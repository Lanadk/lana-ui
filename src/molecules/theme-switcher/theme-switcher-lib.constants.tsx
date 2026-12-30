"use client"

import { ThemeSwitcherLib } from "@/molecules/theme-switcher/theme-switcher-lib";

export const THEME_SWITCHER_CODE_DEFAULT = `// Expanded sidebar
<ThemeSwitcherLib />`;

export const THEME_SWITCHER_CODE_VERTICAL = `// Collapsed sidebar: a column of icons
<ThemeSwitcherLib orientation="vertical" />`;

export const THEME_SWITCHER_CODE_THEMES = `<ThemeSwitcherLib themes={["light", "dark"]} />`;

export const getThemeSwitcherSections = () => [
    {
        title: "Horizontal",
        description: "The choice applies to the whole site, like the sidebar selector. Keyboard: Tab to enter, arrows to change theme.",
        code: THEME_SWITCHER_CODE_DEFAULT,
        component: <ThemeSwitcherLib />,
    },
    {
        title: "Vertical",
        description: "`orientation=\"vertical\"` fits a narrow column, such as a collapsed sidebar.",
        code: THEME_SWITCHER_CODE_VERTICAL,
        component: <ThemeSwitcherLib orientation="vertical" />,
    },
    {
        title: "Two themes",
        description: "`themes` limits the choice, for an app without an “Accessible” theme.",
        code: THEME_SWITCHER_CODE_THEMES,
        component: <ThemeSwitcherLib themes={["light", "dark"]} />,
    },
];
