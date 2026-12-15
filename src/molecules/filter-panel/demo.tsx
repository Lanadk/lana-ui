"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getFilterPanelSections } from "@/molecules/filter-panel/filter-panel-lib.constants";

export default function FilterPanelPage() {
    const sections = getFilterPanelSections();

    return (
        <div>
            <PageHeaderLib
                title="FilterPanel"
                subtitle="On phones, filters tucked behind a Filter (n) button in a panel sliding up from the bottom; from 640 px, filters laid out in the page"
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
