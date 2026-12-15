"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { getDifficultyGaugeSections } from "@/molecules/difficulty-gauge/difficulty-gauge-lib.constants";
import { PageContentLib } from "@/template/page-content/page-content-lib";

export default function DifficultyGaugePage() {
    const sections = getDifficultyGaugeSections();

    return (
        <div>
            <PageHeaderLib
                title="Difficulty Gauge"
                subtitle="Jauge de difficulté (1 à 5)"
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
