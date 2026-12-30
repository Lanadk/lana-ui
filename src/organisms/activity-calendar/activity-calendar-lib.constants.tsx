"use client"

import { cloneElement } from 'react';
import {ActivityCalendarLib} from "@/organisms/activity-calendar/activity-calendar-lib";

export const sampleData = [
    { date: '2024-01-01', count: 0, level: 0 }, // Start of year
    { date: '2024-01-15', count: 5, level: 2 },
    { date: '2024-02-10', count: 8, level: 2 },
    { date: '2024-03-05', count: 12, level: 3 },
    { date: '2024-04-20', count: 16, level: 4 },
    { date: '2024-05-12', count: 3, level: 1 },
    { date: '2024-06-23', count: 2, level: 1 },
    { date: '2024-07-18', count: 9, level: 3 },
    { date: '2024-08-02', count: 16, level: 4 },
    { date: '2024-09-14', count: 7, level: 2 },
    { date: '2024-10-25', count: 14, level: 3 },
    { date: '2024-11-29', count: 11, level: 3 },
    { date: '2024-12-31', count: 0, level: 0 }, // End of year
];

export const ACTIVITY_CALENDAR_CODE_BASIC = `import { ActivityCalendarLib } from "lana-ui";

const data = [
  { date: '2024-01-01', count: 0, level: 0 },
  { date: '2024-06-23', count: 2, level: 1 },
  { date: '2024-08-02', count: 16, level: 4 },
  { date: '2024-12-31', count: 0, level: 0 },
];

<ActivityCalendarLib data={data} />`;

export const ACTIVITY_CALENDAR_CODE_WITH_TOOLTIP = `import { ActivityCalendarLib } from "lana-ui";

<ActivityCalendarLib 
    data={data}
    tooltips={{
        activity: {
            text: (activity) => \`\${activity.count} contributions on \${activity.date}\`,
            placement: 'top',
            offset: 4,
            hoverRestMs: 150,
            withArrow: true,
        }
    }}
/>`;

export const ACTIVITY_CALENDAR_CODE_WITH_CLICK = `import { ActivityCalendarLib } from "lana-ui";
import { cloneElement } from 'react';

<ActivityCalendarLib 
    data={data}
    renderBlock={(block, activity) =>
        cloneElement(block, {
            onClick: () => {
                alert(\`Date: \${activity.date}\\nActions: \${activity.count}\`);
            },
        })
    }
/>`;

export const ACTIVITY_CALENDAR_CODE_USE_CASE = `// Use case: a person's activity
const memberActivityData = [
  { date: '2024-01-01', count: 0, level: 0 },
  { date: '2024-01-15', count: 5, level: 2 }, // 5 actions
  { date: '2024-02-20', count: 12, level: 3 }, // 12 actions
  { date: '2024-03-10', count: 20, level: 4 }, // 20 actions
  { date: '2024-12-31', count: 0, level: 0 },
];

<div>
  <h3>Activity - Jane Example</h3>
  <ActivityCalendarLib 
    data={memberActivityData}
    tooltips={{
        activity: {
            text: (activity) => \`\${activity.count} participations\`,
            placement: 'top',
            withArrow: true,
        }
    }}
  />
</div>`;

export const getActivityCalendarSections = () => [
    {
        title: "One year of activity",
        description: "Give a list of days, each with its `count` and a `level` from 0 to 4 for the color. Include the first and the last day to set the period.",
        code: ACTIVITY_CALENDAR_CODE_BASIC,
        component: (
            <ActivityCalendarLib
                data={sampleData}
            />
        )
    },
    {
        title: "With a tooltip",
        description: "`tooltips.activity.text` writes the bubble of each day.",
        code: ACTIVITY_CALENDAR_CODE_WITH_TOOLTIP,
        component: (
            <ActivityCalendarLib
                data={sampleData}
                tooltips={{
                    activity: {
                        text: activity => `${activity.level} activities on ${activity.date}`,
                        placement: 'top',
                        offset: 6,
                        hoverRestMs: 300,
                        transitionStyles: {
                            duration: 100,
                            common: { fontFamily: 'monospace' },
                        },
                        withArrow: true,
                    },
                }}
            />
        )
    },
    {
        title: "React to a click on a day",
        description: "`renderBlock` gives you the square to clone: add the handlers you need.",
        code: ACTIVITY_CALENDAR_CODE_WITH_CLICK,
        component: (
            <ActivityCalendarLib
                data={sampleData}
                renderBlock={(block, activity) =>
                    cloneElement(block, {
                        onClick: () => {
                            alert(`Date: ${activity.date}\nActions: ${activity.count}`);
                        },
                    })
                }
            />
        )
    },
    {
        title: "The activity of a person",
        description: "A title above and a sentence below tell what is counted: the colors do not say it.",
        code: ACTIVITY_CALENDAR_CODE_USE_CASE,
        component: (
            <div className="space-y-4">
                <h4 className="font-semibold">Activity - Jane Example</h4>
                <ActivityCalendarLib
                    data={sampleData}
                    tooltips={{
                        activity: {
                            text: (activity) => `${activity.count} participations`,
                            placement: 'top',
                            withArrow: true,
                        }
                    }}
                />
                <p className="text-sm opacity-70">
                    Contributions over the year
                </p>
            </div>
        )
    }
];