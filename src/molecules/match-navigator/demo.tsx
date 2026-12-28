"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getMatchNavigatorSections } from "@/molecules/match-navigator/match-navigator-lib.constants";

export default function MatchNavigatorPage() {
    return (
        <div>
            <PageHeaderLib title="MatchNavigator" subtitle="Jump from one match of a searched word to the next" />
            <PageContentLib>
                {getMatchNavigatorSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
