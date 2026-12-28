"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getCodeViewerSections } from "@/molecules/code-viewer/code-viewer-lib.constants";

export default function CodeViewerPage() {
    return (
        <div>
            <PageHeaderLib title="Code viewer" subtitle="Code file with a highlighted passage, or that passage alone as an excerpt" />
            <PageContentLib>
                {getCodeViewerSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
