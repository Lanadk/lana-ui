"use client";

import {AnchorSpacerLib} from "@/organisms/anchor-section/anchor-spacer-lib";
import React from "react";
import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import {AnchorSectionProvider} from "@/organisms/anchor-section/anchor-section-provider";
import {AnchorSection} from "@/organisms/anchor-section/anchor.types";
import {AnchorNavLib} from "@/organisms/anchor-section/anchor-nav-lib";
import {AnchorMenuLib} from "@/organisms/anchor-section/anchor-menu-lib";
import {BaseLayoutLib} from "@/template/base-layout/base-layout-lib";

interface AnchorLayoutLibProps {
    /** Title shown in the PageHeaderLib */
    title?: string;
    /** Subtitle shown in the PageHeaderLib */
    subtitle?: string;
    /** Header custom */
    header?: React.ReactNode;
    /** Sections for the anchor nav */
    sections: AnchorSection[];
    /** Label above the nav (default: "Sections") */
    navLabel?: string;
    /** Below xl, where the side nav disappears: a table of contents in a sticky bar. */
    mobileMenu?: boolean;
    children: React.ReactNode;
}

/**
 * AnchorLayoutLib
 * Generic template: full-width header + sticky anchor nav + content.
 *
 * Usage:
 *   <AnchorLayoutLib title="Statistics" subtitle="..." sections={STATISTICS_SECTIONS}>
 *     {children}
 *   </AnchorLayoutLib>
 *
 *   <AnchorLayoutLib title="Profile" subtitle="..." sections={PROFILE_SECTIONS}>
 *     {children}
 *   </AnchorLayoutLib>
 */
export const AnchorLayoutLib: React.FC<AnchorLayoutLibProps> = ({
                                                                    title,
                                                                    subtitle,
                                                                    sections,
                                                                    header,
                                                                    navLabel,
                                                                    mobileMenu = false,
                                                                    children,
                                                                }: AnchorLayoutLibProps) => {
    return (
        <AnchorSectionProvider initialId={sections[0]?.id}>
            <BaseLayoutLib>
                {/* Header — soit custom, soit PageHeaderLib */}
                {header ?? (
                    <div className="border-b border-main pb-6 mb-8">
                        <PageHeaderLib title={title!} subtitle={subtitle} />
                    </div>
                )}

                {mobileMenu && <AnchorMenuLib sections={sections} label={navLabel} />}

                {/* ── Two columns: sticky anchor nav + content ── */}
                <div className="flex gap-8 items-start">
                    <aside className="hidden xl:block w-52 shrink-0 sticky top-8 self-start max-h-[calc(100vh-4rem)] overflow-y-auto">
                        <AnchorNavLib sections={sections} label={navLabel} />
                    </aside>

                    <div className="flex-1 min-w-0">
                        {children}
                        <AnchorSpacerLib sections={sections} />
                    </div>
                </div>
            </BaseLayoutLib>
        </AnchorSectionProvider>
    );
};

/** @deprecated Renamed `AnchorLayoutLib`. */
export const AnchorLayout = AnchorLayoutLib;
