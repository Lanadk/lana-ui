"use client";

import React, { useState } from "react";
import { RangeStepperLib } from "@/molecules/range-stepper/range-stepper-lib";

const CODE = `const [value, setValue] = useState(20);

<RangeStepperLib
  label="Featured items"
  description="Tasks completed among the tasks assigned to them."
  value={value}
  onChange={setValue}
  max={50}
  valueLabel={value === 0 ? "not counted" : \`\${value} %\`}
  muted={value === 0}
/>
`;

const CODE_STEP = `<RangeStepperLib label="Page size" value={value} onChange={setValue} min={5} max={50} step={5} valueLabel={\`\${value} rows\`} />
`;

function DemoWeight() {
    const [value, setValue] = useState(20);
    return (
        <div className="max-w-sm">
            <RangeStepperLib
                label="Featured items"
                description="Tasks completed among the tasks assigned to them."
                value={value}
                onChange={setValue}
                max={50}
                valueLabel={value === 0 ? "not counted" : `${value} %`}
                muted={value === 0}
            />
        </div>
    );
}

function DemoStep() {
    const [value, setValue] = useState(15);
    return (
        <div className="max-w-sm">
            <RangeStepperLib label="Page size" value={value} onChange={setValue} min={5} max={50} step={5} valueLabel={`${value} rows`} />
        </div>
    );
}

export const getRangeStepperSections = () => [
    { title: "Weight in %, 0 shown dimmed", code: CODE, component: <DemoWeight /> },
    { title: "Step of 5, non-zero minimum", code: CODE_STEP, component: <DemoStep /> },
];
