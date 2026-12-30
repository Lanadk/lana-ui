"use client";

import React, { useState } from "react";
import { StepperLib } from "@/molecules/stepper/stepper-lib";

function Demo() {
    const [index, setIndex] = useState(0);
    return <StepperLib index={index} total={4} onChange={setIndex} />;
}

export const getStepperSections = () => [
    { title: "Four steps", description: "`index` starts at 0. The buttons stop at both ends.", code: `<StepperLib index={index} total={4} onChange={setIndex} />`, component: <Demo /> },
];
