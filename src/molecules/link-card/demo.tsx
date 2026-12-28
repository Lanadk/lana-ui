"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getLinkCardSections } from "@/molecules/link-card/link-card-lib.constants";

export default function LinkCardPage() {
    return (
        <div>
            <PageHeaderLib title="LinkCard" subtitle="Fully clickable card" />
            <PageContentLib>
                {getLinkCardSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
