"use client"

import { useState } from 'react'
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getSelectSections } from "@/molecules/select/select-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function SelectPage() {
    const [country, setCountry] = useState('')
    const [city, setCity] = useState('')
    const [category, setCategory] = useState('')

    const sections = getSelectSections(
        country,
        setCountry,
        city,
        setCity,
        category,
        setCategory
    );

    return (
        <div>
            <PageHeaderLib
                title="Select"
                subtitle="Select component with dynamic options for filters and selection"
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
    )
}