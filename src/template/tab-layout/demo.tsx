"use client";

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { getTabLayoutSections } from "@/template/tab-layout/tab-layout-lib.constants";

export default function TabSectionLibPage() {
    const sections = getTabLayoutSections();

    return (
        <div>
            <PageHeaderLib
                title="Tab Section — Templates"
                subtitle="Config-driven declarative layouts: TabLayoutLib"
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
