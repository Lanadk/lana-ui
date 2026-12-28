"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getStepListSections } from "@/molecules/step-list/step-list-lib.constants";

export default function StepListPage() {
    return (
        <div>
            <PageHeaderLib title="Step list" subtitle="Numbered steps, one highlighted at a time" />
            <PageContentLib>
                {getStepListSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
