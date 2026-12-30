import React from "react";
import { FormulaLib } from "@/molecules/formula/formula-lib";

const CODE_FRACTION = `<FormulaLib
  label="Attendance rate"
  result="τ"
  numerator="Σ_{d,j} 𝟙[A_{d,j} ∧ P_{d,j}]"
  denominator="Σ_{d,j} 𝟙[A_{d,j}]"
  factor="× 100"
  legend={[
    { symbol: "d, j", description: "a person, a day" },
    { symbol: "A_{d,j}", description: "person d is expected on day j" },
    { symbol: "P_{d,j}", description: "person d is present on day j" },
  ]}
/>
`;

const CODE_SIMPLE = `<FormulaLib
  result="N_{j}"
  numerator="Σ_{d} 𝟙[P_{d,j}]"
  legend={[{ symbol: "N_{j}", description: "number of people present on day j" }]}
  note="A person counts once, however many times they came that day."
/>
`;

export const getFormulaSections = () => [
    {
        title: "Fraction with a legend",
        description: "`numerator` over `denominator`, then `factor`. `legend` explains each symbol.",
        code: CODE_FRACTION,
        component: (
            <FormulaLib
                label="Attendance rate"
                result="τ"
                numerator="Σ_{d,j} 𝟙[A_{d,j} ∧ P_{d,j}]"
                denominator="Σ_{d,j} 𝟙[A_{d,j}]"
                factor="× 100"
                legend={[
                    { symbol: "d, j", description: "a person, a day" },
                    { symbol: "A_{d,j}", description: "person d is expected on day j" },
                    { symbol: "P_{d,j}", description: "person d is present on day j" },
                ]}
            />
        ),
    },
    {
        title: "Expression with a note",
        description: "Without `denominator`, the numerator is the whole expression. `note` holds exceptions and exclusions.",
        code: CODE_SIMPLE,
        component: (
            <FormulaLib
                result="N_{j}"
                numerator="Σ_{d} 𝟙[P_{d,j}]"
                legend={[{ symbol: "N_{j}", description: "number of people present on day j" }]}
                note="A person counts once, however many times they came that day."
            />
        ),
    },
];
