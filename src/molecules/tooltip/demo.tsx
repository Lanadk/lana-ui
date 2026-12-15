"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getTooltipSections } from "@/molecules/tooltip/tooltip-lib.constants";

export default function TooltipPage() {
    const sections = getTooltipSections();

    return (
        <div>
            <PageHeaderLib
                title="Tooltip"
                subtitle="Short help bubble, on hover and keyboard focus (an icon's label): collapsed menu"
            />

            <PageContentLib>
                {sections.map((section, index) => (
                    <ComponentSectionCodeBlockLib key={index} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
