"use client";

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { getInputControlSections } from "@/atoms/input-control/input-control-lib.constants";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function DemoPage() {
    return (
        <div>
            <PageHeaderLib title="Input Control" subtitle="Input alone, to compose with FormField" />
            <PageContentLib>
                {getInputControlSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
