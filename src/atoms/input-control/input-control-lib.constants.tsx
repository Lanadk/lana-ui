"use client";

import { InputControlLib } from "@/atoms/input-control/input-control-lib";

export const getInputControlSections = () => [
    {
        title: "With an accessible name",
        description: "The control has no label of its own: give it an `aria-label`, or wrap it in `FormFieldLib`. Here, a native date picker.",
        code: `<InputControlLib type="date" aria-label="Start date" />`,
        component: <InputControlLib type="date" aria-label="Start date" />,
    },
    {
        title: "Disabled",
        description: "All native attributes go straight to the `<input>`.",
        code: `<InputControlLib aria-label="Code" defaultValue="Read only value" disabled />`,
        component: <InputControlLib aria-label="Code" defaultValue="Read only value" disabled />,
    },
];
