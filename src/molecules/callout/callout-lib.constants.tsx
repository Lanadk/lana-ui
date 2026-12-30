import React from "react";
import { CalloutLib } from "@/molecules/callout/callout-lib";

const CODE_WARNING = `<CalloutLib variant="warning" title="Estimates, not a headcount">
  <p>These rates are computed from public records only…</p>
</CalloutLib>
`;

const CODE_INFO = `<CalloutLib variant="info">
  <p>Data updated every night from the open source.</p>
</CalloutLib>
`;

const CODE_NOTE = `<CalloutLib variant="note">
  <p>Unassigned members are left out of the ranking.</p>
</CalloutLib>
`;

const p = (t: string) => <p className="m-0">{t}</p>;

export const getCalloutSections = () => [
    {
        title: "Warning",
        description: "A limitation or an approximation the reader must know before using the figures.",
        code: CODE_WARNING,
        component: (
            <CalloutLib variant="warning" title="Estimates, not a headcount">
                {p("These rates are computed from public records only (orders, invoices, attendance sheets).")}
            </CalloutLib>
        ),
    },
    {
        title: "Information",
        description: "The default variant: something useful to understand what follows.",
        code: CODE_INFO,
        component: <CalloutLib variant="info">{p("Data updated every night from the open source.")}</CalloutLib>,
    },
    {
        title: "Note",
        description: "The quietest one, for a secondary detail. `title` replaces the word shown at the top.",
        code: CODE_NOTE,
        component: <CalloutLib variant="note">{p("Unassigned members are left out of the ranking.")}</CalloutLib>,
    },
];
