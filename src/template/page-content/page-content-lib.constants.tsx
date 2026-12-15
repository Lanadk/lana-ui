"use client"

import { PageContentLib } from "@/template/page-content/page-content-lib";
import { WireBox } from "@/template/debug/wireframe/wire-frame.utils";

const CODE_PAGE_CONTENT = `<PageContentLib>
    <SectionA />
    <SectionB />
    <SectionC />
</PageContentLib>`;

export const getPageContentSections = () => [
    {
        title: "Vertical stack",
        description: "Stacks its children with even spacing (space-y-8). Every page of this library uses it to align its demo sections.",
        code: CODE_PAGE_CONTENT,
        component: (
            <PageContentLib>
                <WireBox label="Section A" height="h-12" />
                <WireBox label="Section B" height="h-12" />
                <WireBox label="Section C" height="h-12" />
            </PageContentLib>
        ),
    },
];
