"use client";

import React, { useState } from "react";
import { ButtonLib } from "@/atoms/button/button-lib";
import { TargetTotalLib } from "@/molecules/target-total/target-total-lib";

const CODE = `<TargetTotalLib
  total={total}
  hint="The weights must add up to 100% to be applied."
  dirty={total !== applied}
  applyLabel="Apply these weights"
  onApply={apply}
  onCancel={cancel}
/>
`;

const CODE_EXACT = `<TargetTotalLib total={100} hint="…" dirty={false} applyLabel="Apply" onApply={apply} onCancel={cancel} />
`;

function DemoGap() {
    const [total, setTotal] = useState(103);
    const [applied, setApplied] = useState(100);
    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-2">
                <ButtonLib text="− 1" variant="secondary" size="small" onClick={() => setTotal((t) => t - 1)} />
                <ButtonLib text="+ 1" variant="secondary" size="small" onClick={() => setTotal((t) => t + 1)} />
            </div>
            <TargetTotalLib
                total={total}
                hint="The weights must add up to 100% to be applied."
                dirty={total !== applied}
                applyLabel="Apply these weights"
                onApply={() => setApplied(total)}
                onCancel={() => setTotal(applied)}
            />
        </div>
    );
}

export const getTargetTotalSections = () => [
    { title: "Gap to the total: validation blocked (− / + to try)", code: CODE, component: <DemoGap /> },
    {
        title: "Exact total, nothing changed",
        code: CODE_EXACT,
        component: (
            <TargetTotalLib total={100} hint="The weights must add up to 100% to be applied." dirty={false} applyLabel="Apply" onApply={() => {}} onCancel={() => {}} />
        ),
    },
];
