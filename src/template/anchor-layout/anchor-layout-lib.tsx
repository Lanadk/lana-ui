"use client";

import React from "react";
import { AnchorMenuLib } from "@/organisms/anchor-section/anchor-menu-lib";
import { AnchorNavLib } from "@/organisms/anchor-section/anchor-nav-lib";
import { AnchorSectionProvider } from "@/organisms/anchor-section/anchor-section-provider";
import { AnchorSpacerLib } from "@/organisms/anchor-section/anchor-spacer-lib";
import type { AnchorSection } from "@/organisms/anchor-section/anchor.types";
import { LayoutHeaderLib, type LayoutHeaderProps } from "@/template/_internal/layout-header-lib";
import { BaseLayoutLib } from "@/template/base-layout/base-layout-lib";

export type AnchorLayoutLibProps = LayoutHeaderProps & {
    /** Sections for the anchor nav (no nav when empty) */
    sections: AnchorSection[];
    /** Label above the nav (default: "Sections") */
    navLabel?: string;
    /** Below xl, where the side nav disappears: a table of contents in a sticky bar. */
    mobileMenu?: boolean;
    /** Bar above the content, next to the nav (search, filters…) */
    fixedBar?: React.ReactNode;
    children: React.ReactNode;
};

/**
 * Generic template: full-width header + sticky anchor nav + content.
 *
 * Usage:
 *   <AnchorLayoutLib title="Statistics" subtitle="..." sections={STATISTICS_SECTIONS}>
 *     {children}
 *   </AnchorLayoutLib>
 *
 *   <AnchorLayoutLib header={<ProfileHeader … />} sections={PROFILE_SECTIONS} mobileMenu>
 *     {children}
 *   </AnchorLayoutLib>
 */
export function AnchorLayoutLib({ sections, navLabel, mobileMenu = false, fixedBar, children, ...header }: AnchorLayoutLibProps) {
    const hasNav = sections.length > 0;
    return (
        <AnchorSectionProvider initialId={sections[0]?.id}>
            <BaseLayoutLib>
                <LayoutHeaderLib {...header} />

                {mobileMenu && hasNav && <AnchorMenuLib sections={sections} label={navLabel} />}

                {/* Two columns: sticky anchor nav + content */}
                <div className="flex gap-8 items-start">
                    {hasNav && (
                        <aside className="hidden xl:block w-52 shrink-0 sticky top-8 self-start max-h-[calc(100vh-4rem)] overflow-y-auto">
                            <AnchorNavLib sections={sections} label={navLabel} />
                        </aside>
                    )}

                    <div className="flex-1 min-w-0">
                        {fixedBar && (
                            <div className="border-b border-main pb-3 mb-4 sm:py-3 sm:mb-6">
                                {fixedBar}
                            </div>
                        )}
                        {children}
                        <AnchorSpacerLib sections={sections} />
                    </div>
                </div>
            </BaseLayoutLib>
        </AnchorSectionProvider>
    );
}

/** @deprecated Renamed `AnchorLayoutLib`. */
export const AnchorLayout = AnchorLayoutLib;
