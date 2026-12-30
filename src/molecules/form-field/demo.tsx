"use client";

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { getFormFieldSections } from "@/molecules/form-field/form-field-lib.constants";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function DemoPage() {
    return (
        <div>
            <PageHeaderLib title="Form Field" subtitle="Label tied to any control" />
            <PageContentLib>
                {getFormFieldSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
