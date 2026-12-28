"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getTileGridSections } from "@/molecules/tile-grid/tile-grid-lib.constants";

export default function TileGridPage() {
    return (
        <div>
            <PageHeaderLib title="Tile grid" subtitle="Colored or hatched tiles, and the key that counts each state" />
            <PageContentLib>
                {getTileGridSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
