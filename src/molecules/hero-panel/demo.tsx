"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getHeroPanelSections } from "@/molecules/hero-panel/hero-panel-lib.constants";

export default function HeroPanelPage() {
    return (
        <div>
            <PageHeaderLib title="HeroPanel" subtitle="Page header set apart from the content" />
            <PageContentLib>
                {getHeroPanelSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
