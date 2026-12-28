"use client";

import React, { useState } from "react";
import { StepListLib } from "@/molecules/step-list/step-list-lib";

const STEPS = [{ title: "Gather", text: "The source data." }, { title: "Compute", text: "The result." }];

function Demo() {
    const [active, setActive] = useState(0);
    return <StepListLib steps={STEPS} active={active} onSelect={setActive} />;
}

export const getStepListSections = () => [
    { title: "Two steps", code: `<StepListLib steps={steps} active={active} onSelect={setActive} />`, component: <Demo /> },
];
