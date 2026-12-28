"use client";

import {AnchorSpacer} from "@/template/sections/anchor-section/anchor-spacer";
import React from "react";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import {AnchorSectionProvider} from "@/template/sections/anchor-section/anchor-section-provider";
import {AnchorSection} from "@/template/sections/anchor-section/anchor.types";
import {AnchorNavLib} from "@/template/sections/anchor-section/anchor-nav-lib";
import {AnchorMenuLib} from "@/template/sections/anchor-section/anchor-menu-lib";
import {BaseLayout} from "@/template/base-layout/base-layout-lib";

interface AnchorLayoutProps {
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
export const AnchorLayout: React.FC<AnchorLayoutProps> = ({
                                                                    title,
                                                                    subtitle,
                                                                    sections,
                                                                    header,
                                                                    navLabel,
                                                                    mobileMenu = false,
                                                                    children,
                                                                }: AnchorLayoutProps) => {
    return (
        <AnchorSectionProvider initialId={sections[0]?.id}>
            <BaseLayout>
                {/* Header — soit custom, soit PageHeaderLib */}
                {header ?? (
                    <div className="border-b border-main pb-6 mb-8">
                        <PageHeaderLib title={title!} subtitle={subtitle!} />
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
                        <AnchorSpacer sections={sections} />
                    </div>
                </div>
            </BaseLayout>
        </AnchorSectionProvider>
    );
};