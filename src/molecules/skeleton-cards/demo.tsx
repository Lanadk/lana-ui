"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getSkeletonCardsSections } from "@/molecules/skeleton-cards/skeleton-cards-lib.constants";

export default function SkeletonCardsPage() {
    return (
        <div>
            <PageHeaderLib title="SkeletonCards" subtitle="Greyed cards in place of a loading list" />
            <PageContentLib>
                {getSkeletonCardsSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
