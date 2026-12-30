"use client"

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { getPageStateSections } from "@/organisms/page-state/page-state-lib.constants";
import { PageContentLib } from "@/template/page-content/page-content-lib";

export default function PageStatePage() {
    const sections = getPageStateSections();

    return (
        <div>
            <PageHeaderLib
                title="Page State"
                subtitle="Centered page state: 404, error, no results"
            />

            <PageContentLib>
                {sections.map((section, index) => (
                    <ComponentSectionCodeBlockLib
                        key={index}
                        title={section.title}
                        code={section.code}
                    >
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
