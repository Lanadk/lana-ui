"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getProportionBarSections } from "@/molecules/proportion-bar/proportion-bar-lib.constants";

export default function ProportionBarPage() {
    const sections = getProportionBarSections();

    return (
        <div>
            <PageHeaderLib
                title="ProportionBar"
                subtitle="Breakdown of a total in a single bar, with its legend"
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
