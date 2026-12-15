"use client"

import { getBentoSections } from "@/molecules/bento/bento-lib.constants";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";

export default function BentoPage() {
    const sections = getBentoSections();

    return (
        <div>
            <PageHeaderLib
                title="Bento"
                subtitle="Grid of tiles of various sizes, glass or full color: a home page news feed"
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
