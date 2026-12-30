"use client";

import { InputControlLib } from "@/atoms/input-control/input-control-lib";
import { FormFieldLib } from "@/molecules/form-field/form-field-lib";

export const getFormFieldSections = () => [
    {
        title: "Around a control",
        description: "The child is a function that receives an `id`: put it on your control, and a click on the label focuses it. `required` only shows the mark, set the attribute on the control too.",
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
