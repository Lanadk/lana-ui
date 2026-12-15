"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getFilterGroupSections } from "@/molecules/filter-group/filter-group-lib.constants";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function FilterGroupPage() {
    const sections = getFilterGroupSections();

    return (
        <div>
            <PageHeaderLib
                title="Filter Group"
                subtitle="Generic label above a group of filter controls, with a clear visual separation between neighboring groups"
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
    )
}
