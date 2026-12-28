"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getStepperSections } from "@/molecules/stepper/stepper-lib.constants";

export default function StepperPage() {
    return (
        <div>
            <PageHeaderLib title="Stepper" subtitle="Previous, position, next: in a fixed place, with the progress" />
            <PageContentLib>
                {getStepperSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
