"use client";

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import {
    getAnchorLayoutSections
} from "@/template/anchor-layout/anchor-layout-lib.constants";


export default function AnchorSectionLibPage() {
    const sections = getAnchorLayoutSections();

    return (
        <div>
            <PageHeaderLib
                title="Anchor Section — Templates"
                subtitle="Config-driven declarative layouts: AnchorLayoutLib"
            />

            <PageContentLib>
                {sections.map((section, index) => (
                    <ComponentSectionCodeBlockLib
                        key={index}
                        title={section.title}
                        code={section.code}
                        description={section.description}
                    >
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}