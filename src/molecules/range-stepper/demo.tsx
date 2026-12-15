"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getRangeStepperSections } from "@/molecules/range-stepper/range-stepper-lib.constants";

export default function RangeStepperPage() {
    const sections = getRangeStepperSections();

    return (
        <div>
            <PageHeaderLib
                title="RangeStepper"
                subtitle="Curseur avec boutons − / + pour viser une valeur précise, au doigt comme à la souris"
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
