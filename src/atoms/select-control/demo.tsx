"use client";

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { getSelectControlSections } from "@/atoms/select-control/select-control-lib.constants";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function DemoPage() {
    return (
        <div>
            <PageHeaderLib title="Select Control" subtitle="Dropdown list alone, to compose with FormField" />
            <PageContentLib>
                {getSelectControlSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
