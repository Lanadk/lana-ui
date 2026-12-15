"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {getTableSections} from "@/molecules/table/table-lib.constants";

export default function BadgePage() {
    const sections = getTableSections();

    return (
        <div>
            <PageHeaderLib
                title="Table"
                subtitle="Table component for data in a paginated or plain table"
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