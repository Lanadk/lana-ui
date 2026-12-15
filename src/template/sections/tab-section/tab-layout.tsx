"use client";

import React from "react";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { BaseLayout } from "@/template/base-layout/base-layout-lib";
import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";
import { TabSectionProvider } from "@/template/sections/tab-section/tab-section-provider";
import { TabBarLib } from "@/template/sections/tab-section/tab-bar-lib";

interface TabLayoutProps {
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
 * TabLayout
 * Generic template: full-width header, tab bar, then one
 * section at a time across the full width. For a page too long to
 * scroll through (compare: AnchorLayout, all sections and a side nav).
 *
 * Usage:
 *   <TabLayout header={<ProfileHeader … />} sections={SECTIONS}>
 *     {SECTIONS.map((s) => (
 *       <TabPanelLib key={s.id} id={s.id}>…</TabPanelLib>
 *     ))}
 *   </TabLayout>
 */
export function TabLayout({ title, subtitle, header, sections, tabsLabel, children }: TabLayoutProps) {
    return (
        <TabSectionProvider ids={sections.map((s) => s.id)}>
            <BaseLayout>
                {header ?? (
                    <div className="border-b border-main pb-6 mb-8">
                        <PageHeaderLib title={title!} subtitle={subtitle!} />
                    </div>
                )}

                <TabBarLib sections={sections} label={tabsLabel} />
                {children}
            </BaseLayout>
        </TabSectionProvider>
    );
}
