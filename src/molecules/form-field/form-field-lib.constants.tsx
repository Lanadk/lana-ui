"use client";

import { InputControlLib } from "@/atoms/input-control/input-control-lib";
import { FormFieldLib } from "@/molecules/form-field/form-field-lib";

export const getFormFieldSections = () => [
    {
        title: "Around a control",
        code: `<FormFieldLib label="Start date" required>
  {(id) => <InputControlLib id={id} type="date" required />}
</FormFieldLib>`,
        component: (
            <FormFieldLib label="Start date" required>
                {(id) => <InputControlLib id={id} type="date" required />}
            </FormFieldLib>
        ),
    },
];
