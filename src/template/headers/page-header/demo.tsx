"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getPageHeaderSections } from "@/template/headers/page-header/page-header-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function PageHeaderPage() {
    const sections = getPageHeaderSections();

    return (
        <div>
            <PageHeaderLib
                title="Page Header"
                subtitle="Composant header de page avec titre et sous-titre pour uniformiser les en-têtes"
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
    )
}