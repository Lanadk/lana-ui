"use client"

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { ComponentSectionCodeBlockLib } from "@/template/sections/code-block-section/component-section-code-block-lib";
import { PageContentLib } from "@/template/page-content/page-content-lib";
import { getConversationSections } from "@/organisms/conversation/conversation-lib.constants";

export default function ConversationPage() {
    return (
        <div>
            <PageHeaderLib title="Conversation" subtitle="An exchange shown as a messaging app" />
            <PageContentLib>
                {getConversationSections().map((section) => (
                    <ComponentSectionCodeBlockLib key={section.title} title={section.title} code={section.code}>
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );
}
