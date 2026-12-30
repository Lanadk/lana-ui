"use client"

import { CodeBlockLib } from "@/molecules/code-block/code-block-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { ButtonLib } from "@/atoms/button/button-lib";
import { BadgeLib } from "@/atoms/badge/badge-lib";

export const CODE_BLOCK_CODE_DEFAULT = `<CodeBlockLib code={\`<ButtonLib text="Submit" />\`}>
  <ButtonLib text="Submit" />
</CodeBlockLib>`;

export const CODE_BLOCK_CODE_SECTION = `<ComponentSectionCodeBlockLib
  title="Badge"
  description="A title and a description above the preview."
  code={\`<BadgeLib text="Approved" variant="primary" />\`}
>
  <BadgeLib text="Approved" variant="primary" />
</ComponentSectionCodeBlockLib>`;

export const getCodeBlockSections = () => [
    {
        title: "Preview and code",
        description: "Shows the component, then its code when clicking “Show Code”.",
        code: CODE_BLOCK_CODE_DEFAULT,
        component: (
            <CodeBlockLib code={`<ButtonLib text="Submit" />`}>
                <ButtonLib text="Submit" />
            </CodeBlockLib>
        ),
    },
    {
        title: "With a title",
        description: "`ComponentSectionCodeBlockLib` adds a title and a description above the block.",
        code: CODE_BLOCK_CODE_SECTION,
        component: (
            <ComponentSectionCodeBlockLib
                title="Badge"
                description="A title and a description above the preview."
                code={`<BadgeLib text="Approved" variant="primary" />`}
            >
                <BadgeLib text="Approved" variant="primary" />
            </ComponentSectionCodeBlockLib>
        ),
    },
];
