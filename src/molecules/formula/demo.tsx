"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getFormulaSections } from "@/molecules/formula/formula-lib.constants";

export default function FormulaDemo() {
    return <DemoPage sections={getFormulaSections()} />;
}
