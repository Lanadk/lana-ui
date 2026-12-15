"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getActivityCalendarSections } from "@/molecules/activity-calendar/activity-calendar.constants-lib";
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
                subtitle="Calendrier d'activité type GitHub pour visualiser les contributions"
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