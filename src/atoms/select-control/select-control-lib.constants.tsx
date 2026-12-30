"use client";

import { SelectControlLib } from "@/atoms/select-control/select-control-lib";

export const getSelectControlSections = () => [
    {
        title: "With an accessible name",
        description: "Write the options as with a native `<select>`. Without a label around it, give it an `aria-label`.",
        code: `<SelectControlLib aria-label="Size">
  <option>Small</option>
  <option>Large</option>
</SelectControlLib>`,
        component: (
            <SelectControlLib aria-label="Size">
                <option>Small</option>
                <option>Large</option>
            </SelectControlLib>
        ),
    },
];
