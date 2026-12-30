"use client";

import { InputControlLib } from "@/atoms/input-control/input-control-lib";

export const getInputControlSections = () => [
    {
        title: "With an accessible name",
        code: `<InputControlLib type="date" aria-label="Start date" />`,
        component: <InputControlLib type="date" aria-label="Start date" />,
    },
    {
        title: "Disabled",
        code: `<InputControlLib aria-label="Code" defaultValue="Read only value" disabled />`,
        component: <InputControlLib aria-label="Code" defaultValue="Read only value" disabled />,
    },
];
