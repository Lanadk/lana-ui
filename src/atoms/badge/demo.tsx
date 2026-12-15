"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { getBadgeSections } from "@/atoms/badge/badge-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";

export default function BadgePage() {
    const sections = getBadgeSections();

    return (
        <div>
            <PageHeaderLib
                title="Badge"
                subtitle="Labels, tags or statuses"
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