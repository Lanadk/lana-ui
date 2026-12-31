import React from "react";
import { ActivityTracksLib, type ActivityTrack } from "@/organisms/activity-tracks/activity-tracks-lib";

const tracks: ActivityTrack[] = [
    {
        id: "tickets", label: "Tickets", detail: "46 opened",
        points: [
            { date: "2026-10-06", value: 4, category: "support" },
            { date: "2026-10-14", value: 18, category: "support" },
            { date: "2026-10-14", value: 6, category: "sales" },
            { date: "2026-10-21", value: 7, category: "sales" },
            { date: "2026-11-02", value: 11, category: "support" },
        ],
    },
    { id: "calls", label: "Calls", detail: "31 answered", points: [{ date: "2026-10-15", value: 22, category: "support" }, { date: "2026-11-03", value: 9, category: "sales" }] },
];

export const getActivityTracksSections = () => [
    {
        title: "Two activities on the same axis",
        description: "Each row has its own scale: the figure of its highest bar is written. `categories` colors the bars and adds the legend.",
        code: `<ActivityTracksLib
  ariaLabel="Activity of the launch"
  start="2026-10-01"
  end="2026-11-05"
  categories={[
    { id: "support", label: "Support", color: "var(--lana-chart-6)" },
    { id: "sales", label: "Sales", color: "var(--lana-chart-2)" },
  ]}
  tracks={[{ id: "calls", label: "Calls", points: [{ date: "2026-10-15", value: 22, category: "support" }] }]}
/>`,
        component: (
            <ActivityTracksLib
                ariaLabel="Activity of the launch"
                start="2026-10-01"
                end="2026-11-05"
                categories={[
                    { id: "support", label: "Support", color: "var(--lana-chart-6)" },
                    { id: "sales", label: "Sales", color: "var(--lana-chart-2)" },
                ]}
                tracks={tracks}
            />
        ),
    },
];
