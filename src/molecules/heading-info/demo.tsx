"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getHeadingInfoSections } from "@/molecules/heading-info/heading-info-lib.constants";

export default function HeadingInfoPage() {
    const sections = getHeadingInfoSections();

    return (
        <div>
            <PageHeaderLib
                title="HeadingInfo"
                subtitle="Titre de bloc en petites capitales, avec une bulle d'information à droite"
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
