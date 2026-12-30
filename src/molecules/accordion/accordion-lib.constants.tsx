import React from "react";
import { AccordionLib } from "@/molecules/accordion/accordion-lib";
import { FormulaLib } from "@/molecules/formula/formula-lib";

const CODE_DEFAULT = `<AccordionLib
  items={[
    { id: "method", title: "Method", content: <p>…</p> },
    { id: "sources", title: "Sources", hint: "3 datasets", content: <p>…</p> },
  ]}
/>
`;

const CODE_FORMULA = `<AccordionLib
  multiple={false}
  defaultOpenIds={["rate"]}
  items={[
    {
      id: "rate",
      title: "Attendance rate",
      content: <FormulaLib result="τ" numerator="Σ_{d,j} 𝟙[A_{d,j} ∧ P_{d,j}]" denominator="Σ_{d,j} 𝟙[A_{d,j}]" factor="× 100" legend={[…]} framed={false} />,
    },
    { id: "meeting", title: "Meeting attendance", content: … },
  ]}
/>
`;

const text = (t: string) => <p className="text-sm" style={{ color: "var(--lana-foreground)" }}>{t}</p>;

export const getAccordionSections = () => [
    {
        title: "Several panels open",
        description: "The default: everything is closed at first, and the reader can open as many panels as needed to compare them.",
        code: CODE_DEFAULT,
        component: (
            <AccordionLib
                items={[
                    { id: "method", title: "Method", content: text("A day is expected when a team meeting was held during the contract.") },
                    { id: "sources", title: "Sources", hint: "3 datasets", content: text("Schedules, minutes, attendance sheets.") },
                ]}
            />
        ),
    },
    {
        title: "One panel at a time",
        description: "`multiple={false}` closes the open panel when another one opens. `defaultOpenIds` opens the first one from the start. A panel can hold any content, here formulas.",
        code: CODE_FORMULA,
        component: (
            <AccordionLib
                multiple={false}
                defaultOpenIds={["rate"]}
                items={[
                    {
                        id: "rate",
                        title: "Attendance rate",
                        content: (
                            <FormulaLib
                                result="τ"
                                numerator="Σ_{d,j} 𝟙[A_{d,j} ∧ P_{d,j}]"
                                denominator="Σ_{d,j} 𝟙[A_{d,j}]"
                                factor="× 100"
                                legend={[
                                    { symbol: "A_{d,j}", description: "person d is expected on day j" },
                                    { symbol: "P_{d,j}", description: "person d is present on day j" },
                                ]}
                                framed={false}
                            />
                        ),
                    },
                    {
                        id: "meeting",
                        title: "Meeting attendance",
                        content: <FormulaLib result="τ^{meeting}" numerator="Σ_{d,j} 𝟙[S_{j} ∧ M_{d,j} ∧ PS_{d,j}]" denominator="Σ_{d,j} 𝟙[S_{j} ∧ M_{d,j}]" factor="× 100" legend={[]} framed={false} />,
                    },
                ]}
            />
        ),
    },
];
