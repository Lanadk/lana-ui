"use client";

import React from "react";
import { LayoutHeaderLib, type LayoutHeaderProps } from "@/template/_internal/layout-header-lib";
import { BaseLayoutLib } from "@/template/base-layout/base-layout-lib";
import { AnchorSection } from "@/organisms/anchor-section/anchor.types";
import { TabSectionProvider } from "@/organisms/tab-section/tab-section-provider";
import { TabBarLib } from "@/organisms/tab-section/tab-bar-lib";

type TabLayoutLibProps = LayoutHeaderProps & {
    /** Sections, one per tab */
    sections: AnchorSection[];
    /** Accessible name of the tab bar (default: "Sections") */
    tabsLabel?: string;
    /** Content: one `TabPanelLib` per section, same `id` */
    children: React.ReactNode;
};

/**
 * TabLayoutLib
 * Generic template: full-width header, tab bar, then one
 * section at a time across the full width. For a page too long to
 * scroll through (compare: AnchorLayoutLib, all sections and a side nav).
 *
 * Usage:
 *   <TabLayoutLib header={<ProfileHeader … />} sections={SECTIONS}>
 *     {SECTIONS.map((s) => (
 *       <TabPanelLib key={s.id} id={s.id}>…</TabPanelLib>
 *     ))}
 *   </TabLayoutLib>
 */
export function TabLayoutLib({ sections, tabsLabel, children, ...header }: TabLayoutLibProps) {
    return (
        <TabSectionProvider ids={sections.map((s) => s.id)}>
            <BaseLayoutLib>
                <LayoutHeaderLib {...header} />

                <TabBarLib sections={sections} label={tabsLabel} />
                {children}
            </BaseLayoutLib>
        </TabSectionProvider>
    );
}

/** @deprecated Renamed `TabLayoutLib`. */
export const TabLayout = TabLayoutLib;
