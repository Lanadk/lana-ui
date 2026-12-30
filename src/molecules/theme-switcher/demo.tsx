"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getThemeSwitcherSections } from "@/molecules/theme-switcher/theme-switcher-lib.constants";

export default function ThemeSwitcherDemo() {
    return <DemoPage sections={getThemeSwitcherSections()} />;
}
