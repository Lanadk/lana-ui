"use client"

import { useState } from "react";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getSpanSections } from "@/atoms/span/span-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function SpanPage() {
    const [clickCount, setClickCount] = useState(0);
    const sections = getSpanSections(clickCount, setClickCount);

    return (
        <div>
            <PageHeaderLib
                title="Span"
                subtitle="Inline span with text, children and icon support"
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