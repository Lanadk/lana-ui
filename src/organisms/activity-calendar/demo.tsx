"use client"

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";
import { getActivityCalendarSections } from "@/organisms/activity-calendar/activity-calendar-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function ActivityCalendarPage() {
    const sections = getActivityCalendarSections();

    return (
        <div>
            <PageHeaderLib
                title="Activity Calendar"
                subtitle="GitHub-style activity calendar to visualize contributions"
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