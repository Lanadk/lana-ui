"use client"

import { getScrollProgressSections } from "@/molecules/scroll-progress/scroll-progress-lib.constants";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";

export default function ScrollProgressPage() {
    const sections = getScrollProgressSections();

    return (
        <div>
            <PageHeaderLib
                title="Scroll Progress"
                subtitle="Vertical bar following the view's position in the page, one dot per section: right edge of a landing page"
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
