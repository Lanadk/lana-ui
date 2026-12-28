"use client";

import {AnchorSpacer} from "@/template/sections/anchor-section/anchor-spacer";
import React from "react";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { AnchorSectionProvider } from "@/template/sections/anchor-section/anchor-section-provider";
import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";
import { AnchorNavLib } from "@/template/sections/anchor-section/anchor-nav-lib";
import { BaseLayout } from "@/template/base-layout/base-layout-lib";

interface AnchorLayoutFixHeaderProps {
    /** Title shown in the PageHeaderLib */
    title?: string;
    /** Subtitle shown in the PageHeaderLib */
    subtitle?: string;
    /** On phones, subtitle clamped to two lines with "Read more" (see PageHeaderLib) */
    collapsibleSubtitle?: boolean;
    /** Header custom */
    header?: React.ReactNode;
    /** Sticky bar inserted in the content flow (under the header, above the children) */
    fixedBar?: React.ReactNode;
    /** Sections for the anchor nav (aside hidden when empty) */
    sections: AnchorSection[];
    /** Label above the nav (default: "Sections") */
    navLabel?: string;
    children: React.ReactNode;
}

export const AnchorLayoutFixHeader: React.FC<AnchorLayoutFixHeaderProps> = ({
                                                                                 title,
                                                                                 subtitle,
                                                                                 collapsibleSubtitle = false,
                                                                                 sections,
                                                                                 header,
                                                                                 fixedBar,
                                                                                 navLabel,
                                                                                 children,
                                                                             }: AnchorLayoutFixHeaderProps) => {
    return (
        <AnchorSectionProvider initialId={sections[0]?.id}>
            <BaseLayout>
                {/* Header — soit custom, soit PageHeaderLib */}
                {header ?? (
                    <div className="border-b border-main pb-2 mb-4 sm:pb-6 sm:mb-8">
                        <PageHeaderLib title={title!} subtitle={subtitle!} collapsible={collapsibleSubtitle} />
                    </div>
                )}

                {/* ── Two-column: sticky anchor nav (if sections) + content ── */}
                <div className="flex gap-8 items-start">
                    {sections.length > 0 && (
                        <aside className="hidden xl:block w-52 shrink-0 sticky top-8 self-start">
                            <AnchorNavLib sections={sections} label={navLabel} />
                        </aside>
                    )}

                    <div className="flex-1 min-w-0 flex flex-col">
                        {fixedBar && (
                            <div className="border-b border-main pb-3 mb-4 sm:py-3 sm:mb-6">
                                {fixedBar}
                            </div>
                        )}
                        {children}
                        <AnchorSpacer sections={sections} />
                    </div>
                </div>
            </BaseLayout>
        </AnchorSectionProvider>
    );
};
