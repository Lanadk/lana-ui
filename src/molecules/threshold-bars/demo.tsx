"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getThresholdBarsSections } from "@/molecules/threshold-bars/threshold-bars-lib.constants";

export default function ThresholdBarsPage() {
    return (
        <div>
            <PageHeaderLib title="Threshold bars" subtitle="Horizontal bars compared, with a dashed threshold" />
            <PageContentLib>
                {getThresholdBarsSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
