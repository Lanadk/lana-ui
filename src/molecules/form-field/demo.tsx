"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getFormFieldSections } from "@/molecules/form-field/form-field-lib.constants";

export default function FormFieldDemo() {
    return <DemoPage sections={getFormFieldSections()} />;
}
