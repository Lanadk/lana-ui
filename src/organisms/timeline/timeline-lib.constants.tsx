import React from "react";
import { TimelineLane, TimelineLib } from "@/organisms/timeline/timeline-lib";

const LANES: TimelineLane[] = [
    {
        id: "roles",
        label: "Roles",
        color: "var(--lana-chart-1)",
        periods: [{ id: "m1", label: "Current role", detail: "2nd term", start: "2022-05-14", end: null }],
    },
    {
        id: "teams",
        label: "Teams",
        color: "var(--lana-chart-2)",
        periods: [
            { id: "e1", label: "Team A", start: "2022-05-17", end: "2024-01-08" },
            { id: "e2", label: "Team B", start: "2024-01-09", end: "2024-09-04" },
            { id: "e3", label: "Team C", start: "2024-09-05", end: "2024-12-12" },
            { id: "e4", label: "Team D", start: "2024-12-13", end: null, href: "#" },
        ],
    },
    {
        id: "cycles",
        label: "Cycles",
        color: "var(--lana-chart-3)",
        periods: [
            { id: "c1", label: "Cycle 1", start: "2022-06-28", end: "2024-06-09" },
            { id: "c2", label: "Cycle 2", start: "2024-07-18", end: null },
        ],
    },
];

const CODE = `<TimelineLib
  start="2022-05-01" end="2026-11-22"
  lanes={[
    { id: "teams", label: "Teams", color: "var(--lana-chart-2)",
      periods: [{ id: "e1", label: "Team A", start: "2022-05-17", end: "2024-01-08" }, …] },
    …
  ]}
  events={[{ date: "2024-06-09", label: "Interruption" }]}
/>
`;

export const getTimelineSections = () => [
    {
        title: "Lanes and events",
        description: "Each lane holds periods; `end: null` means still in progress. `events` are numbered above the axis and repeated in the legend.",
        code: CODE,
        component: (
            <TimelineLib
                start="2022-05-01"
                end="2026-11-22"
                lanes={LANES}
                events={[{ date: "2024-06-09", label: "Interruption" }]}
                ariaLabel="Example timeline"
            />
        ),
    },
];
