"use client";

import React, { useState } from "react";
import { RadioCardOption, RadioCardsLib } from "@/molecules/radio-cards/radio-cards-lib";

const OPTIONS: RadioCardOption[] = [
    { id: "balanced", label: "Balanced", description: "Decisions first, then reviews, then every kind of initiative.", badge: "default" },
    { id: "presence", label: "Presence", description: "Being there when the team decides, in meetings and workshops alike." },
    { id: "writing", label: "Writing", description: "Writing and improving documents: proposals, reports." },
    { id: "review", label: "Review", description: "Questioning and debating: questions and talks." },
];

const CODE = `const [choice, setChoice] = useState<string | null>("balanced");

<RadioCardsLib
  legend="Scenarios"
  options={[
    { id: "balanced", label: "Balanced", description: "…", badge: "default" },
    { id: "presence", label: "Presence", description: "…" },
  ]}
  value={choice}
  onSelect={setChoice}
/>
`;

const CODE_NONE = `<RadioCardsLib legend="Scenarios" options={options} value={null} onSelect={choose} />
`;

function Demo({ initial }: { initial: string | null }) {
    const [choice, setChoice] = useState<string | null>(initial);
    return <RadioCardsLib legend="Scenarios" options={OPTIONS} value={choice} onSelect={setChoice} />;
}

export const getRadioCardsSections = () => [
    {
        title: "One option chosen",
        description: "Real radio buttons: the arrows of the keyboard move the choice. On phones, the cards are shown in two columns.",
        code: CODE,
        component: <Demo initial="balanced" />,
    },
    {
        title: "No option chosen",
        description: "`value={null}` when the current setting matches none of the options.",
        code: CODE_NONE,
        component: <Demo initial={null} />,
    },
];
