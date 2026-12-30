"use client";

import React from "react";
import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { BaseLayoutLib } from "@/template/base-layout/base-layout-lib";
import { AnchorSection } from "@/organisms/anchor-section/anchor.types";
import { TabSectionProvider } from "@/organisms/tab-section/tab-section-provider";
import { TabBarLib } from "@/organisms/tab-section/tab-bar-lib";

interface TabLayoutLibProps {
    /** Title shown in the PageHeaderLib (without `header`) */
    title?: string;
    /** Subtitle shown in the PageHeaderLib (without `header`) */
    subtitle?: string;
    /** Custom header, always visible above the tabs */
    header?: React.ReactNode;
    /** Sections, one per tab */
    sections: AnchorSection[];
    /** Accessible name of the tab bar (default: "Sections") */
    tabsLabel?: string;
    /** Content: one `TabPanelLib` per section, same `id` */
    children: React.ReactNode;
}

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
export function TabLayoutLib({ title, subtitle, header, sections, tabsLabel, children }: TabLayoutLibProps) {
    return (
        <TabSectionProvider ids={sections.map((s) => s.id)}>
            <BaseLayoutLib>
                {header ?? (
                    <div className="border-b border-main pb-6 mb-8">
                        <PageHeaderLib title={title!} subtitle={subtitle} />
                    </div>
                )}

                <TabBarLib sections={sections} label={tabsLabel} />
                {children}
            </BaseLayoutLib>
        </TabSectionProvider>
    );
}

/** @deprecated Renamed `TabLayoutLib`. */
export const TabLayout = TabLayoutLib;
