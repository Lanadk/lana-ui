"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getInstallPromptSections } from "@/molecules/install-prompt/install-prompt-lib.constants";

export default function InstallPromptPage() {
    const sections = getInstallPromptSections();

    return (
        <div>
            <PageHeaderLib
                title="InstallPrompt"
                subtitle="Suggestion to install the site as an app, on the home screen"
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
