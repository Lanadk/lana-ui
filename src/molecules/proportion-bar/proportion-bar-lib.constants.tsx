import React from "react";
import { ProportionBarLib } from "@/molecules/proportion-bar/proportion-bar-lib";

const SEGMENTS = [
    { id: "a", label: "CategoryA", value: 42, color: "var(--lana-chart-1)" },
    { id: "b", label: "CategoryB", value: 27, color: "var(--lana-chart-2)" },
    { id: "c", label: "CategoryC", value: 21, color: "var(--lana-chart-3)" },
    { id: "d", label: "CategoryD", value: 9, color: "var(--lana-chart-4)" },
    { id: "e", label: "CategoryE", value: 4, color: "var(--lana-chart-5)" },
];

const CODE = `<ProportionBarLib
  ariaLabel="Breakdown of the 103 items by category"
  segments={[
    { id: "a", label: "CategoryA", value: 42, color: "var(--lana-chart-1)" },
    { id: "b", label: "CategoryB", value: 27, color: "var(--lana-chart-2)" },
    …
  ]}
/>
`;

export const getProportionBarSections = () => [
    {
        title: "Breakdown of a total",
        description: "Give the values: the shares are computed. `ariaLabel` sums up in a sentence what the bar shows.",
        code: CODE,
        component: <ProportionBarLib segments={SEGMENTS} ariaLabel="Breakdown of the 103 items by category" />,
    },
    {
        title: "With a unit",
        description: "`formatValue` writes the values in your unit, minutes here.",
        code: `<ProportionBarLib segments={segments} formatValue={(n) => \`\${n} min\`} ariaLabel="…" />`,
        component: <ProportionBarLib segments={SEGMENTS} formatValue={(n) => `${n} min`} ariaLabel="Breakdown of the 103 minutes by category" />,
    },
];
