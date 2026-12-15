"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getBareButtonSections } from "@/atoms/bare-button/bare-button-lib.constants";

export default function BareButtonPage() {
    const sections = getBareButtonSections();

    return (
        <div>
            <PageHeaderLib
                title="BareButton"
                subtitle="Bouton sans habillage autour d'un contenu quelconque, atteignable au clavier"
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
