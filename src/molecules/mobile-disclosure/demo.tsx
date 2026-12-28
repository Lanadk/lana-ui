"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getMobileDisclosureSections } from "@/molecules/mobile-disclosure/mobile-disclosure-lib.constants";

export default function MobileDisclosurePage() {
    return (
        <div>
            <PageHeaderLib title="Mobile disclosure" subtitle="Folded on mobile, open on large screens" />
            <PageContentLib>
                {getMobileDisclosureSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
