"use client"

import { CheckboxLib } from "@/molecules/checkbox/checkbox-lib";

export const CHECKBOX_CODE_BASIC = `const [checked, setChecked] = useState(false);

<CheckboxLib
  isChecked={checked}
  onToggle={() => setChecked(!checked)}
/>`;

export const CHECKBOX_CODE_LABEL = `const [checked, setChecked] = useState(true);

<CheckboxLib
  isChecked={checked}
  onToggle={() => setChecked(!checked)}
  label="Breakdown by age group"
/>`;

export const CHECKBOX_CODE_DISABLED = `<CheckboxLib
  isChecked={false}
  onToggle={() => {}}
  label="Unavailable for now"
  disabled
/>`;

export const CHECKBOX_CODE_LIST = `const [selected, setSelected] = useState<string[]>(["age"]);
const toggle = (id: string) =>
  setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

<div className="flex flex-col gap-2">
  <CheckboxLib isChecked={selected.includes("age")} onToggle={() => toggle("age")} label="Breakdown by age" />
  <CheckboxLib isChecked={selected.includes("parity")} onToggle={() => toggle("parity")} label="Parity" />
  <CheckboxLib isChecked={selected.includes("tenure")} onToggle={() => toggle("tenure")} label="Length of tenure" />
</div>`;

export const getCheckboxSections = (
    checked: boolean,
    setChecked: (value: boolean) => void,
    labelChecked: boolean,
    setLabelChecked: (value: boolean) => void,
    selected: string[],
    toggle: (id: string) => void
) => [
    {
        title: "Without a label",
        code: CHECKBOX_CODE_BASIC,
        component: (
            <CheckboxLib isChecked={checked} onToggle={() => setChecked(!checked)} />
        )
    },
    {
        title: "With a label",
        code: CHECKBOX_CODE_LABEL,
        component: (
            <CheckboxLib
                isChecked={labelChecked}
                onToggle={() => setLabelChecked(!labelChecked)}
                label="Breakdown by age group"
            />
        )
    },
    {
        title: "Disabled",
        code: CHECKBOX_CODE_DISABLED,
        component: (
            <CheckboxLib
                isChecked={false}
                onToggle={() => {}}
                label="Unavailable for now"
                disabled
            />
        )
    },
    {
        title: "Multiple selection list",
        code: CHECKBOX_CODE_LIST,
        component: (
            <div className="flex flex-col gap-2">
                <CheckboxLib isChecked={selected.includes("age")} onToggle={() => toggle("age")} label="Breakdown by age" />
                <CheckboxLib isChecked={selected.includes("parity")} onToggle={() => toggle("parity")} label="Parity" />
                <CheckboxLib isChecked={selected.includes("tenure")} onToggle={() => toggle("tenure")} label="Length of tenure" />
            </div>
        )
    },
];
