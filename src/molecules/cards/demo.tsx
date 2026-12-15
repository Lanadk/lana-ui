"use client"

import {PageHeaderLib} from "@/template/headers/page-header/page-header-lib";
import {getCardsSections} from "@/molecules/cards/cards-lib.constants";
export default function KpiCardPage() {
    const sections = getCardsSections();
    return (
        <div>
            <PageHeaderLib
                title="KPI Cards"
                subtitle="Cartes KPI, KPI avec barre et liste résumée"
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
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";


import {PageContentLib} from "@/template/page-content/page-content-lib";
