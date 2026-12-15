"use client"

import {PageHeaderLib} from "@/template/headers/page-header/page-header-lib";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";
import {getFilterBarSections} from "@/molecules/filter-bar/filter-bar-lib.constants";

export default function FilterBarPage() {

    const sections = getFilterBarSections();

    return (
        <div>
            <PageHeaderLib
                title= "Filter Bar"
                subtitle="Barre de filtre"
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