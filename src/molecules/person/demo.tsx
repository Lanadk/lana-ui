"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getPersonSections } from "@/molecules/person/person-lib.constants";

export default function PersonPage() {
    return (
        <div>
            <PageHeaderLib title="Person" subtitle="Photo or initials, name and affiliation of a person" />
            <PageContentLib>
                {getPersonSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
