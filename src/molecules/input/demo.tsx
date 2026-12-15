"use client"

import { useState } from 'react'
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getInputSections } from "@/molecules/input/input-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function InputPage() {
    const [searchValue, setSearchValue] = useState('')
    const [filterValue, setFilterValue] = useState('')
    const [disabledValue] = useState('Read only value')

    const sections = getInputSections(
        searchValue,
        setSearchValue,
        filterValue,
        setFilterValue,
        disabledValue
    );

    return (
        <div>
            <PageHeaderLib
                title="Input"
                subtitle="Input component for search, filters and data entry"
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