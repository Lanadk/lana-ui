"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getStatusBannerSections } from "@/molecules/status-banner/status-banner-lib.constants";

export default function StatusBannerPage() {
    const sections = getStatusBannerSections();

    return (
        <div>
            <PageHeaderLib
                title="StatusBanner"
                subtitle="Banner saying which setting applies and that it can be changed"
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
